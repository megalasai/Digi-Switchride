import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PRODUCT_NAME } from '@digi-switchride/shared';
import { normalizeIndiaPhone } from '../common/helpers';
import { currentTenantId } from '../common/tenant-als';
import { HELLOEVEEZ_LEGACY_SLUGS, HELLOEVEEZ_SLUG, TenantsService } from '../tenants/tenants.service';
import { AppNotification, AppNotificationDocument } from '../schemas/engagement.schema';

export type BookingConfirmedWhatsApp = {
  riderPhone?: string;
  tenantId?: string;
  vehicleModel?: string;
  registrationNumber?: string;
  pickupAt: Date;
  returnAt: Date;
  verificationUrl?: string;
};

@Injectable()
export class WhatsAppService {
  private readonly logger = new Logger(WhatsAppService.name);

  constructor(
    private config: ConfigService,
    private tenants: TenantsService,
    @InjectModel(AppNotification.name) private notificationModel: Model<AppNotificationDocument>,
  ) {}

  async notifyOpsRequest(data: {
    kind: 'Breakdown' | 'ServiceRequest' | 'WebsiteBooking';
    riderPhone?: string;
    riderName?: string;
    summary: string;
    tenantId?: string;
  }) {
    const tenantName = await this.tenantName(data.tenantId);
    const kindLabel =
      data.kind === 'Breakdown' ? 'breakdown' : data.kind === 'WebsiteBooking' ? 'website booking' : 'service request';
    const rider = data.riderName?.trim() || 'Rider';
    const body = [
      `${PRODUCT_NAME}: ${kindLabel} received`,
      '',
      `Hi ${rider}, we received your ${kindLabel}.`,
      data.summary,
      '',
      'Our operations team has been notified and will follow up.',
      '',
      `Regards, ${tenantName}`,
    ].join('\n');
    const extra = this.config.get<string>('WHATSAPP_ALERT_TO')?.trim();
    const riderTarget = data.kind === 'WebsiteBooking' ? undefined : data.riderPhone;
    const phones = [...new Set([riderTarget, extra].map((p) => p?.trim()).filter(Boolean) as string[])];
    let sent = false;
    for (const phone of phones) {
      const ok = await this.sendText(phone, body);
      sent = sent || ok;
    }
    try {
      await this.notificationModel.create({
        title: `Rider ${kindLabel} logged`,
        body,
        audience: 'ActiveRiders',
        channel: 'WhatsApp',
        status: sent ? 'Sent' : 'Queued',
        sentAt: sent ? new Date() : undefined,
      });
    } catch (err) {
      this.logger.warn(`WhatsApp notice row skipped: ${err instanceof Error ? err.message : err}`);
    }
    return { sent, body };
  }

  async notifyBookingConfirmed(data: BookingConfirmedWhatsApp) {
    try {
      const tenantName = await this.tenantName(data.tenantId || currentTenantId() || undefined);
      const body = this.bookingConfirmedMessage({
        tenantName,
        vehicleModel: data.vehicleModel?.trim() || 'Vehicle',
        registrationNumber: data.registrationNumber?.trim() || '',
        pickupAt: data.pickupAt,
        returnAt: data.returnAt,
        verificationUrl: data.verificationUrl || this.verificationUrl(data.riderPhone),
      });
      const sent = await this.sendText(data.riderPhone, body);
      await this.notificationModel.create({
        title: 'Booking confirmed — action needed',
        body,
        audience: 'ActiveRiders',
        channel: 'WhatsApp',
        status: sent ? 'Sent' : 'Queued',
        sentAt: sent ? new Date() : undefined,
      });
      return { sent, body };
    } catch (err) {
      this.logger.warn(`WhatsApp booking message skipped: ${err instanceof Error ? err.message : err}`);
      return { sent: false, body: '' };
    }
  }

  bookingConfirmedMessage(input: {
    tenantName: string;
    vehicleModel: string;
    registrationNumber: string;
    pickupAt: Date;
    returnAt: Date;
    verificationUrl: string;
  }) {
    const vehicleLine = input.registrationNumber
      ? `${input.vehicleModel} (${input.registrationNumber})`
      : input.vehicleModel;
    return [
      'Booking confirmed — action needed',
      '',
      `Hi! Your rental with ${input.tenantName} is confirmed.`,
      '',
      'Vehicle',
      vehicleLine,
      '',
      'Rental Period',
      `Pickup: ${this.formatWhen(input.pickupAt)}`,
      `Return: ${this.formatWhen(input.returnAt)}`,
      '',
      'Please complete your details and DigiLocker verification here before pickup:',
      input.verificationUrl,
      '',
      'This takes a few minutes. Once done, our team can hand over the vehicle.',
      '',
      'Regards,',
      input.tenantName,
    ].join('\n');
  }

  addRentalPeriod(start: Date, bookingType?: string, durationDays?: number) {
    const end = new Date(start);
    if (durationDays && durationDays > 0) {
      end.setDate(end.getDate() + durationDays);
      return end;
    }
    switch (bookingType) {
      case 'Hourly':
        end.setHours(end.getHours() + 1);
        break;
      case 'Daily':
        end.setDate(end.getDate() + 1);
        break;
      case 'Weekly':
        end.setDate(end.getDate() + 7);
        break;
      case 'Quarterly':
        end.setMonth(end.getMonth() + 3);
        break;
      case 'Monthly':
      default:
        end.setMonth(end.getMonth() + 1);
        break;
    }
    return end;
  }

  private formatWhen(value: Date) {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    })
      .format(value)
      .replace(',', ',');
  }

  verificationUrl(seed?: string) {
    const fillBase = (
      this.config.get<string>('DIGILOCKER_FILL_BASE_URL') || 'https://api.vendor.velosta.com/fill'
    )
      .trim()
      .replace(/\/$/, '');
    const configured = this.config.get<string>('DIGILOCKER_VERIFICATION_URL')?.trim();
    if (configured && !/digilocker\.gov\.in/i.test(configured) && !/\/fill\/?$/i.test(configured)) {
      return configured;
    }
    const token = (seed || Date.now().toString(36))
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(-6)
      .toLowerCase()
      .padStart(6, 'x');
    return `${fillBase}/${token}`;
  }

  private async tenantName(tenantId?: string) {
    try {
      const tenant = tenantId ? await this.tenants.findById(tenantId) : null;
      const slug = (tenant as { slug?: string } | null)?.slug || '';
      if (!slug || slug === HELLOEVEEZ_SLUG || HELLOEVEEZ_LEGACY_SLUGS.includes(slug)) {
        return 'helloeveez pvt ltd';
      }
      return tenant?.name || 'helloeveez pvt ltd';
    } catch {
      return 'helloeveez pvt ltd';
    }
  }

  private async sendText(phone: string | undefined, body: string) {
    const token = this.config.get<string>('WHATSAPP_TOKEN')?.trim();
    const phoneId = this.config.get<string>('WHATSAPP_PHONE_NUMBER_ID')?.trim();
    if (!token || !phoneId || !phone) {
      this.logger.log('WhatsApp is not configured or rider has no phone; message queued.');
      return false;
    }
    const to = `91${normalizeIndiaPhone(phone)}`;
    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to,
        type: 'text',
        text: { body, preview_url: true },
      }),
    });
    if (!res.ok) {
      const detail = await res.text();
      this.logger.warn(`WhatsApp API ${res.status}: ${detail.slice(0, 400)}`);
      return false;
    }
    return true;
  }
}
