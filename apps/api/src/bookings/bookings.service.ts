import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import type { BookingType } from '@digi-switchride/shared';
import { Booking, BookingDocument, Payment, PaymentDocument, Promotion, PromotionDocument, Ride, RideDocument } from '../schemas/booking.schema';
import { Customer, CustomerDocument, KycSubmission, KycSubmissionDocument } from '../schemas/customer.schema';
import { Vehicle, VehicleDocument } from '../schemas/fleet.schema';
import { RentalPlan, RentalPlanDocument } from '../schemas/rental.schema';
import { calculateGst, calculateRideFare, estimateFare, maskAadhaar, normalizeIndiaPhone, normalizeKycDocumentNumber, phoneLookupValues, resolveRiderUsername, toGeoLocation } from '../common/helpers';
import { IoTService } from '../iot/iot.service';
import { hubAllowed } from '../common/hub-scope';
import { currentTenantId, runWithoutTenant } from '../common/tenant-als';
import { runInWriteTenant } from '../common/tenant-write';
import { ConfigService } from '@nestjs/config';
import { EngagementService } from '../engagement/engagement.service';
import { WhatsAppService } from '../engagement/whatsapp.service';
import { PayuService } from '../payments/payu.service';
import { readSecret } from '../config/secrets';
import { extractMongoId, findByEitherId } from '../common/mongo-id';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
    @InjectModel(Ride.name) private rideModel: Model<RideDocument>,
    @InjectModel(Customer.name) private customerModel: Model<CustomerDocument>,
    @InjectModel(Vehicle.name) private vehicleModel: Model<VehicleDocument>,
    @InjectModel(Promotion.name) private promotionModel: Model<PromotionDocument>,
    @InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>,
    @InjectModel(RentalPlan.name) private planModel: Model<RentalPlanDocument>,
    @InjectModel(KycSubmission.name) private kycModel: Model<KycSubmissionDocument>,
    private iotService: IoTService,
    private whatsapp: WhatsAppService,
    private engagement: EngagementService,
    private payu: PayuService,
    private config: ConfigService,
  ) {}

  async create(customerId: string, vehicleId: string, bookingType: BookingType, promoCode?: string) {
    const customer = await this.customerModel.findById(customerId);
    if (!customer || customer.kycStatus !== 'Approved') {
      throw new BadRequestException('KYC must be approved before booking');
    }

    const vehicle = await this.vehicleModel.findById(vehicleId);
    if (!vehicle || vehicle.status !== 'Available') {
      throw new BadRequestException('Vehicle is not available');
    }

    let estimated = estimateFare(bookingType);
    if (promoCode) {
      const promo = await this.promotionModel.findOne({
        code: promoCode.toUpperCase(),
        isActive: true,
        validFrom: { $lte: new Date() },
        validTo: { $gte: new Date() },
      });
      if (promo) {
        estimated = promo.discountType === 'Percentage'
          ? estimated * (1 - promo.discountValue / 100)
          : Math.max(0, estimated - promo.discountValue);
        promo.currentUses += 1;
        await promo.save();
      }
    }

    const pickupAt = new Date();
    const returnAt = this.whatsapp.addRentalPeriod(pickupAt, bookingType);
    const booking = await this.bookingModel.create({
      customerId,
      vehicleId,
      hubId: vehicle.hubId,
      bookingType,
      status: 'Confirmed',
      estimatedAmount: estimated,
      promoCode,
      startTime: pickupAt,
      endTime: returnAt,
    });

    const ride = await this.rideModel.create({
      bookingId: booking._id.toString(),
      vehicleId,
      customerId,
    });

    vehicle.status = 'Reserved';
    await vehicle.save();

    await this.whatsapp.notifyBookingConfirmed({
      riderPhone: customer.phone,
      tenantId: (customer as { tenantId?: string }).tenantId,
      vehicleModel: vehicle.model,
      registrationNumber: vehicle.registrationNumber,
      pickupAt,
      returnAt,
    });

    return this.toBooking(booking, ride._id.toString());
  }

  async listPublicPlans() {
    const scoped = await this.planModel.find({ isActive: true }).sort({ charges: 1, name: 1 });
    const rows = scoped.length
      ? scoped
      : await runWithoutTenant(() => this.planModel.find({ isActive: true }).sort({ charges: 1, name: 1 }));
    return {
      items: rows.map((p) => ({
        id: p._id.toString(),
        name: p.name,
        charges: p.charges,
        durationDays: p.durationDays,
        billingFrequency: p.billingFrequency,
        eligibility: p.eligibility ?? null,
        terms: p.terms ?? null,
      })),
    };
  }

  async createWebsiteBooking(data: {
    fullName: string;
    phone: string;
    email?: string;
    city?: string;
    bookingType?: BookingType;
    planId?: string;
    planName?: string;
    startDate?: string;
    vehiclePreference?: string;
    notes?: string;
    enquiry?: boolean;
  }) {
    const tenantId = currentTenantId();
    if (!tenantId) {
      throw new BadRequestException('helloeveez organization is not configured in MoventraX. Create tenant slug helloeveez.');
    }
    return runInWriteTenant(tenantId, async () => {
      const phone = normalizeIndiaPhone(data.phone);
      const fullName = data.fullName.trim();
      let customer = await this.customerModel.findOne({ phone: { $in: phoneLookupValues(phone) } });
      if (!customer) {
        customer = await this.customerModel.create({
          username: resolveRiderUsername(undefined, phone),
          phone,
          fullName,
          email: data.email?.trim().toLowerCase() || undefined,
          address: data.city?.trim() || undefined,
          kycStatus: 'NotSubmitted',
          accountStatus: 'Active',
        });
      } else {
        if (fullName) customer.fullName = fullName;
        if (data.email?.trim()) customer.email = data.email.trim().toLowerCase();
        if (data.city?.trim()) customer.address = data.city.trim();
        await customer.save();
      }

      const vehicle = await this.vehicleModel.findOne({ status: 'Available' }).sort({ updatedAt: -1 });
      const plan = data.planId
        ? (await this.planModel.findById(data.planId)) ||
          (await runWithoutTenant(() => this.planModel.findById(data.planId)))
        : null;
      const enquiry = Boolean(data.enquiry);
      const bookingType = toBookingType(plan?.billingFrequency, data.bookingType || 'Daily');
      const pickupAt = data.startDate ? new Date(data.startDate) : new Date();
      const returnAt = this.whatsapp.addRentalPeriod(pickupAt, bookingType, plan?.durationDays);
      const planLabel = plan?.name || data.planName;
      const notes = [
        enquiry ? 'Enquiry (no payment)' : null,
        planLabel ? `Plan: ${planLabel}` : null,
        data.vehiclePreference ? `Vehicle: ${data.vehiclePreference}` : null,
        data.city ? `City: ${data.city}` : null,
        data.notes?.trim() || null,
      ]
        .filter(Boolean)
        .join(' · ');

      const booking = await this.bookingModel.create({
        customerId: customer._id.toString(),
        vehicleId: vehicle?._id.toString() || 'unassigned',
        hubId: vehicle?.hubId || 'unassigned',
        bookingType,
        status: 'Draft',
        estimatedAmount: enquiry ? 0 : plan?.charges ?? estimateFare(bookingType),
        startTime: pickupAt,
        endTime: returnAt,
        source: enquiry ? 'WebsiteEnquiry' : 'Website',
        notes: notes || undefined,
        customerName: fullName,
        customerPhone: phone,
      });
      booking.verificationUrl = this.whatsapp.verificationUrl(booking._id.toString());
      await booking.save();

      const summary = enquiry
        ? `Website enquiry from ${fullName} (${phone}) — no payment`
        : `${planLabel || bookingType} EV booking from ${fullName} (${phone})`;
      try {
        await this.engagement.createOpsAlert({
          kind: 'WebsiteBooking',
          title: enquiry ? `Website enquiry · ${fullName}` : `Website booking · ${fullName}`,
          body: summary + (notes ? ` · ${notes}` : ''),
          href: '/bookings',
          entityId: booking._id.toString(),
          riderId: customer._id.toString(),
          tenantId: tenantId || undefined,
        });
      } catch {
        /* admin alert is best-effort */
      }
      try {
        await this.whatsapp.notifyOpsRequest({
          kind: 'WebsiteBooking',
          riderPhone: phone,
          riderName: fullName,
          summary,
          tenantId: tenantId || undefined,
        });
      } catch {
        /* WhatsApp is best-effort */
      }

      return {
        id: booking._id.toString(),
        customerId: customer._id.toString(),
        status: booking.status,
        bookingType: booking.bookingType,
        estimatedAmount: booking.estimatedAmount,
        verificationUrl: booking.verificationUrl,
        enquiry,
        message: enquiry
          ? 'Enquiry received. Our team will contact you. No payment is required.'
          : 'Booking received. Pay with UPI to confirm, then upload KYC.',
      };
    });
  }

  async submitWebsiteKyc(
    bookingId: string,
    phone: string,
    documents: { documentType: string; documentNumber?: string; blobUrl: string }[],
  ) {
    const booking = await findByEitherId(this.bookingModel, bookingId);
    if (!booking) throw new NotFoundException('Booking not found');
    const expected = normalizeIndiaPhone(booking.customerPhone || '');
    const given = normalizeIndiaPhone(phone);
    if (!expected || expected !== given) {
      throw new BadRequestException('Phone number does not match this booking');
    }
    if (booking.source === 'WebsiteEnquiry') {
      throw new BadRequestException('Enquiry requests do not need KYC on the website');
    }
    if (booking.status !== 'Confirmed') {
      throw new BadRequestException('Pay with UPI first, then upload KYC and submit the request');
    }
    const customer = await findByEitherId(this.customerModel, booking.customerId);
    if (!customer) throw new NotFoundException('Customer not found');
    const riderKey = extractMongoId(customer._id) || booking.customerId;
    const tenantId = (customer as { tenantId?: string }).tenantId;
    const submitted: { documentType: string; status: string }[] = [];
    for (const doc of documents) {
      const allowed = ['Aadhaar', 'PAN', 'DrivingLicence', 'Selfie'];
      if (!allowed.includes(doc.documentType)) {
        throw new BadRequestException('Document type must be Aadhaar, PAN, Driving Licence or Selfie');
      }
      if (!doc.blobUrl?.trim()) throw new BadRequestException(`${doc.documentType} image is required`);
      if (doc.blobUrl.length > 7_000_000) {
        throw new BadRequestException(`${doc.documentType} file is too large (max about 5 MB)`);
      }
      let number = '';
      try {
        number = normalizeKycDocumentNumber(doc.documentType, doc.documentNumber);
      } catch (err) {
        throw new BadRequestException(err instanceof Error ? err.message : `${doc.documentType} number is required`);
      }
      const masked = doc.documentType === 'Aadhaar' && number ? maskAadhaar(number) : number || undefined;
      await this.kycModel.create({
        customerId: riderKey,
        documentType: doc.documentType,
        documentNumberMasked: masked,
        blobUrl: doc.blobUrl.trim(),
        status: 'Pending',
        ...(tenantId ? { tenantId } : {}),
      });
      submitted.push({ documentType: doc.documentType, status: 'Pending' });
    }
    customer.kycStatus = 'Pending';
    await customer.save();
    booking.notes = [booking.notes, 'KYC uploaded from website'].filter(Boolean).join(' · ');
    await booking.save();
    try {
      await this.engagement.createOpsAlert({
        kind: 'WebsiteBooking',
        title: `Website KYC · ${booking.customerName || given}`,
        body: `KYC submitted after payment for booking ${booking._id.toString()}`,
        href: '/kyc',
        entityId: booking._id.toString(),
        riderId: riderKey,
        tenantId: tenantId || currentTenantId() || undefined,
      });
    } catch {
      /* best-effort */
    }
    return {
      id: booking._id.toString(),
      status: booking.status,
      kycStatus: customer.kycStatus,
      documents: submitted,
      message: 'KYC uploaded. Your booking request is submitted for review.',
    };
  }

  async confirmWebsitePaid(bookingId: string, phone: string) {
    const booking = await findByEitherId(this.bookingModel, bookingId);
    if (!booking) throw new NotFoundException('Booking not found');
    const expected = normalizeIndiaPhone(booking.customerPhone || '');
    const given = normalizeIndiaPhone(phone);
    if (!expected || expected !== given) {
      throw new BadRequestException('Phone number does not match this booking');
    }
    if (booking.status === 'Draft') booking.status = 'Confirmed';
    const vehicle =
      booking.vehicleId && booking.vehicleId !== 'unassigned'
        ? await findByEitherId(this.vehicleModel, booking.vehicleId)
        : null;
    const pickupAt = booking.startTime || new Date();
    const returnAt = booking.endTime || this.whatsapp.addRentalPeriod(pickupAt, booking.bookingType);
    const verificationUrl = booking.verificationUrl || this.whatsapp.verificationUrl(booking._id.toString());
    booking.verificationUrl = verificationUrl;
    const alreadySent = Boolean(booking.confirmationWhatsAppSentAt);
    const sent = alreadySent
      ? true
      : (
          await this.whatsapp.notifyBookingConfirmed({
            riderPhone: given,
            tenantId: currentTenantId() || undefined,
            vehicleModel:
              vehicle?.model ||
              booking.notes?.match(/Vehicle:\s*([^·]+)/)?.[1]?.trim() ||
              booking.notes?.match(/Plan:\s*([^·]+)/)?.[1]?.trim() ||
              'Vehicle',
            registrationNumber: vehicle?.registrationNumber || '',
            pickupAt,
            returnAt,
            verificationUrl,
          })
        ).sent;
    if (!alreadySent) booking.confirmationWhatsAppSentAt = new Date();
    await booking.save();
    return {
      id: booking._id.toString(),
      status: booking.status,
      whatsappSent: sent,
      verificationUrl,
      message: sent
        ? 'Payment recorded. A WhatsApp confirmation was sent to your number.'
        : 'Payment recorded. WhatsApp could not be sent yet; our team will follow up.',
    };
  }

  async createPublicPayuCheckout(data: {
    kind: 'rental' | 'store';
    fullName: string;
    phone: string;
    email: string;
    city?: string;
    bookingType?: BookingType;
    planId?: string;
    planName?: string;
    startDate?: string;
    vehiclePreference?: string;
    notes?: string;
    amount?: number;
    items?: { name: string; qty: number; price: number }[];
    address?: string;
    gstin?: string;
    coupon?: string;
  }) {
    const apiPublic = readSecret(this.config, 'PUBLIC_APP_URL', 'http://localhost:4000').replace(/\/$/, '');
    const booking = await this.createWebsiteBooking({
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      city: data.city,
      bookingType: data.bookingType || 'Daily',
      planId: data.planId,
      planName: data.planName,
      startDate: data.startDate,
      vehiclePreference: data.vehiclePreference,
      notes: [
        data.kind === 'store' ? 'Store order' : 'Rental booking',
        data.address ? `Address: ${data.address}` : null,
        data.gstin ? `GSTIN: ${data.gstin}` : null,
        data.coupon ? `Coupon: ${data.coupon}` : null,
        data.items?.length
          ? data.items.map((i) => `${i.qty} x ${i.name} @ ${i.price}`).join(', ')
          : null,
        data.notes,
      ]
        .filter(Boolean)
        .join(' · ')
        .slice(0, 500),
    });
    const itemTotal = data.items?.reduce((sum, i) => sum + i.qty * i.price, 0) ?? 0;
    const amount = Number(data.amount || itemTotal || booking.estimatedAmount || 0);
    if (!(amount > 0)) {
      throw new BadRequestException('This plan needs a custom quote. Use Contact us, call, or WhatsApp.');
    }
    const invoiceNumber = `HEV${booking.id.slice(-10)}`.toUpperCase();
    const callback = `${apiPublic}/api/v1/public/payu/return?tenantSlug=helloeveez&ref=${booking.id}`;
    const successUrl = `${callback}&status=success`;
    const failureUrl = `${callback}&status=failure`;
    const link = await this.payu.createCheckout({
      amount,
      description: data.planName || (data.kind === 'store' ? 'helloeveez store' : 'helloeveez rental'),
      invoiceNumber,
      customerName: data.fullName.trim(),
      customerEmail: data.email.trim().toLowerCase(),
      customerPhone: data.phone,
      successUrl,
      failureUrl,
    });
    await this.paymentModel.create({
      customerId: booking.customerId || 'website',
      bookingId: booking.id,
      amount,
      currency: 'INR',
      status: 'Created',
      gatewayProvider: 'PayU',
      method: 'PayU',
      gatewayOrderId: link.id || invoiceNumber,
      reference: invoiceNumber,
    });
    if (amount !== booking.estimatedAmount) {
      await this.bookingModel.updateOne({ _id: booking.id }, { $set: { estimatedAmount: amount } });
    }
    return {
      ...booking,
      amount,
      provider: 'PayU',
      checkoutUrl: link.url,
      invoiceNumber,
      message: 'Redirecting to PayU.',
    };
  }

  async get(bookingId: string) {
    const booking = await this.bookingModel.findById(bookingId);
    if (!booking) throw new NotFoundException('Booking not found');
    const ride = await this.rideModel.findOne({ bookingId });
    return this.toBooking(booking, ride?._id.toString());
  }

  async list(customerId: string, status?: string, page = 1, pageSize = 20) {
    const filter: Record<string, unknown> = { customerId };
    if (status) filter.status = status;
    const total = await this.bookingModel.countDocuments(filter);
    const items = await this.bookingModel.find(filter).sort({ createdAt: -1 }).skip((page - 1) * pageSize).limit(pageSize);
    const result = await Promise.all(items.map(async (b) => {
      const ride = await this.rideModel.findOne({ bookingId: b._id.toString() });
      return this.toBooking(b, ride?._id.toString());
    }));
    return { items: result, page, pageSize, totalCount: total };
  }

  async cancel(bookingId: string) {
    const booking = await this.bookingModel.findById(bookingId);
    if (!booking) throw new NotFoundException('Booking not found');
    if (['Completed', 'Cancelled'].includes(booking.status)) {
      throw new BadRequestException('Cannot cancel this booking');
    }
    booking.status = 'Cancelled';
    await booking.save();
    await this.vehicleModel.findByIdAndUpdate(booking.vehicleId, { status: 'Available' });
    const ride = await this.rideModel.findOne({ bookingId });
    return this.toBooking(booking, ride?._id.toString());
  }

  async adminList(status?: string, page = 1, pageSize = 20) {
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    const total = await this.bookingModel.countDocuments(filter);
    const items = await this.bookingModel.find(filter).sort({ createdAt: -1 }).skip((page - 1) * pageSize).limit(pageSize);
    const riderIds = [...new Set(items.map((b) => b.customerId))];
    const riders = await this.customerModel.find({ _id: { $in: riderIds } });
    const riderMap = Object.fromEntries(riders.map((r) => [r._id.toString(), r]));
    const result = await Promise.all(items.map(async (b) => {
      const ride = await this.rideModel.findOne({ bookingId: b._id.toString() });
      const rider = riderMap[b.customerId];
      return {
        ...this.toBooking(b, ride?._id.toString()),
        customerName: b.customerName || rider?.fullName || null,
        customerPhone: b.customerPhone || rider?.phone || null,
      };
    }));
    return { items: result, page, pageSize, totalCount: total };
  }

  async startRide(rideId: string, customerId: string, idempotencyKey?: string, location?: { lat: number; lng: number }) {
    const ride = await this.rideModel.findById(rideId);
    if (!ride || ride.customerId !== customerId) throw new NotFoundException('Ride not found');

    if (ride.status === 'InProgress') return this.toRide(ride);
    if (idempotencyKey) {
      const existing = await this.rideModel.findOne({ startIdempotencyKey: idempotencyKey });
      if (existing) return this.toRide(existing);
    }

    ride.status = 'InProgress';
    ride.startedAt = new Date();
    ride.startIdempotencyKey = idempotencyKey;
    if (location) ride.startLocation = toGeoLocation(location.lat, location.lng);
    await ride.save();

    const booking = await this.bookingModel.findByIdAndUpdate(ride.bookingId, { status: 'Active', startTime: ride.startedAt }, { new: true });
    const vehicle = await this.vehicleModel.findById(ride.vehicleId);
    if (vehicle) {
      vehicle.status = 'InRide';
      if (location) {
        vehicle.lastLat = location.lat;
        vehicle.lastLng = location.lng;
        vehicle.lastTelemetryAt = ride.startedAt;
      }
      await vehicle.save();
      if (vehicle.iotDeviceId) await this.iotService.sendCommand(vehicle.iotDeviceId, 'Unlock');
    }

    return this.toRide(ride);
  }

  async endRide(rideId: string, customerId: string, idempotencyKey?: string, location?: { lat: number; lng: number }) {
    const ride = await this.rideModel.findById(rideId);
    if (!ride || ride.customerId !== customerId) throw new NotFoundException('Ride not found');

    if (ride.status === 'Ended') {
      return { ride: this.toRide(ride), fare: ride.finalFare ?? 0, paymentId: null, invoiceUrl: null };
    }

    ride.status = 'Ended';
    ride.endedAt = new Date();
    ride.endIdempotencyKey = idempotencyKey;
    if (location) ride.endLocation = toGeoLocation(location.lat, location.lng);
    ride.durationMinutes = ride.startedAt ? Math.floor((ride.endedAt.getTime() - ride.startedAt.getTime()) / 60000) : 0;

    const booking = await this.bookingModel.findById(ride.bookingId);
    ride.finalFare = calculateRideFare(ride.durationMinutes ?? 0, booking?.bookingType ?? 'PerMinute');
    await ride.save();

    if (booking) {
      booking.status = 'Completed';
      booking.endTime = ride.endedAt;
      await booking.save();
    }

    const vehicle = await this.vehicleModel.findById(ride.vehicleId);
    if (vehicle) {
      vehicle.status = 'Available';
      await vehicle.save();
      if (vehicle.iotDeviceId) await this.iotService.sendCommand(vehicle.iotDeviceId, 'Lock');
    }

    const gst = calculateGst(ride.finalFare ?? 0);
    const payment = await this.paymentModel.create({
      customerId,
      bookingId: ride.bookingId,
      amount: (ride.finalFare ?? 0) + gst,
      gstAmount: gst,
      status: 'Created',
    });

    return { ride: this.toRide(ride), fare: ride.finalFare ?? 0, paymentId: payment._id.toString(), invoiceUrl: null };
  }

  async getActiveRide(customerId: string) {
    const ride = await this.rideModel.findOne({ customerId, status: 'InProgress' });
    return ride ? this.toRide(ride) : null;
  }

  async getHistory(customerId: string, page = 1, pageSize = 20) {
    const filter = { customerId, status: 'Ended' };
    const total = await this.rideModel.countDocuments(filter);
    const items = await this.rideModel.find(filter).sort({ endedAt: -1 }).skip((page - 1) * pageSize).limit(pageSize);
    return { items: items.map((r) => this.toRide(r)), page, pageSize, totalCount: total };
  }

  async getActiveRidesAdmin() {
    const rides = await this.rideModel.find({ status: 'InProgress' }).sort({ startedAt: -1 });
    const vehicleIds = [...new Set(rides.map((r) => r.vehicleId))];
    const customerIds = [...new Set(rides.map((r) => r.customerId))];
    const [vehicles, customers] = await Promise.all([
      this.vehicleModel.find({ _id: { $in: vehicleIds } }),
      this.customerModel.find({ _id: { $in: customerIds } }),
    ]);
    const vehicleMap = Object.fromEntries(vehicles.map((v) => [v._id.toString(), v]));
    const customerMap = Object.fromEntries(customers.map((c) => [c._id.toString(), c]));
    return rides
      .filter((r) => {
        const vehicle = vehicleMap[r.vehicleId];
        return hubAllowed(vehicle?.hubId);
      })
      .map((r) => {
      const vehicle = vehicleMap[r.vehicleId];
      const customer = customerMap[r.customerId];
      return {
        ...this.toRide(r),
        customerId: r.customerId,
        customerName: customer?.fullName,
        customerPhone: customer?.phone,
        vehicleRegistration: vehicle?.registrationNumber,
        vehicleType: vehicle?.type,
        wheelClass: vehicle?.wheelClass,
        batteryPercent: vehicle?.batteryPercent,
        odometerKm: vehicle?.odometerKm,
        speedKmh: vehicle?.speedKmh,
        ignition: vehicle?.ignition,
        model: vehicle?.model,
        vehicleStatus: vehicle?.status,
        lastPlace: vehicle?.lastPlace ?? null,
        lastPlaceKind: vehicle?.lastPlaceKind ?? null,
        lastLocation:
          vehicle?.lastLat != null && vehicle?.lastLng != null
            ? { lat: vehicle.lastLat, lng: vehicle.lastLng }
            : this.toRide(r).startLocation,
        lastTelemetryAt: vehicle?.lastTelemetryAt,
        locationTrail: (vehicle?.locationTrail ?? []).map((p) => ({
          lat: p.lat,
          lng: p.lng,
          at: p.at,
        })),
      };
    });
  }

  private toBooking(b: BookingDocument, rideId?: string) {
    return {
      id: b._id.toString(),
      customerId: b.customerId,
      vehicleId: b.vehicleId,
      hubId: b.hubId,
      bookingType: b.bookingType,
      status: b.status,
      estimatedAmount: b.estimatedAmount,
      currency: b.currency,
      rideId,
      createdAt: (b as any).createdAt,
      startTime: b.startTime,
      endTime: b.endTime,
      source: b.source ?? null,
      notes: b.notes ?? null,
      customerName: b.customerName ?? null,
      customerPhone: b.customerPhone ?? null,
    };
  }

  private toRide(r: RideDocument) {
    const start = r.startLocation?.coordinates;
    const end = r.endLocation?.coordinates;
    return {
      id: r._id.toString(),
      bookingId: r.bookingId,
      vehicleId: r.vehicleId,
      status: r.status,
      startedAt: r.startedAt,
      endedAt: r.endedAt,
      startLocation: start ? { lat: start[1], lng: start[0] } : null,
      endLocation: end ? { lat: end[1], lng: end[0] } : null,
      durationMinutes: r.durationMinutes,
      distanceKm: r.distanceKm,
    };
  }
}

function toBookingType(frequency?: string, fallback: BookingType = 'Monthly'): BookingType {
  if (frequency === 'Hourly' || frequency === 'Daily' || frequency === 'Weekly' || frequency === 'Monthly') return frequency;
  if (frequency === 'Quarterly') return 'Monthly';
  return fallback;
}
