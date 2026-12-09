import { Body, Controller, Get, Param, Post, Query, Req, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { AuthGuard } from '@nestjs/passport';
import { AdminGuard } from '../auth/admin.guard';
import { PublicCheckoutDto, WebsiteBookingDto, WebsiteBookingKycDto, WebsiteBookingPaidDto } from '../auth/dto/admin-auth.dto';
import { BookingsService } from './bookings.service';
import { PayuService } from '../payments/payu.service';
import { ConfigService } from '@nestjs/config';
import { readSecret } from '../config/secrets';

@Controller('v1/public')
export class PublicWebsiteBookingsController {
  constructor(
    private bookingsService: BookingsService,
    private payu: PayuService,
    private config: ConfigService,
  ) {}

  @Get('plans')
  listPlans() {
    return this.bookingsService.listPublicPlans();
  }

  @Post('bookings')
  createFromWebsite(@Body() body: WebsiteBookingDto) {
    return this.bookingsService.createWebsiteBooking(body);
  }

  @Post('bookings/:id/paid')
  confirmPaid(@Param('id') id: string, @Body() body: WebsiteBookingPaidDto) {
    return this.bookingsService.confirmWebsitePaid(id, body.phone);
  }

  @Post('bookings/:id/kyc')
  submitKyc(@Param('id') id: string, @Body() body: WebsiteBookingKycDto) {
    return this.bookingsService.submitWebsiteKyc(id, body.phone, body.documents);
  }

  @Post('checkout')
  checkout(@Body() body: PublicCheckoutDto) {
    return this.bookingsService.createPublicPayuCheckout(body);
  }

  @Get('payu/return')
  async payuReturn(@Query() query: Record<string, string>, @Res() res: Response) {
    const result = await this.payu.markFromReturn(query);
    const origin = readSecret(this.config, 'HELLOEVEEZ_WEB_URL', 'https://helloeveez.com').replace(/\/$/, '');
    const path = result.paid ? '/pay/success' : '/pay/failed';
    const ref = result.bookingId || result.paymentId || query.ref || '';
    return res.redirect(`${origin}${path}?ref=${encodeURIComponent(String(ref))}`);
  }
}

@Controller('v1')
@UseGuards(AuthGuard('jwt'))
export class BookingsController {
  constructor(private bookingsService: BookingsService) {}

  @Post('bookings')
  create(@Req() req: { user: { customerId: string } }, @Body() body: { vehicleId: string; bookingType: string; promoCode?: string }) {
    return this.bookingsService.create(req.user.customerId, body.vehicleId, body.bookingType as any, body.promoCode);
  }

  @Get('bookings')
  list(@Req() req: { user: { customerId: string } }, @Query('status') status?: string, @Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.bookingsService.list(req.user.customerId, status, +page, +pageSize);
  }

  @Get('bookings/:bookingId')
  get(@Param('bookingId') bookingId: string) {
    return this.bookingsService.get(bookingId);
  }

  @Post('bookings/:bookingId/cancel')
  cancel(@Param('bookingId') bookingId: string) {
    return this.bookingsService.cancel(bookingId);
  }

  @Post('rides/:rideId/start')
  startRide(@Req() req: { user: { customerId: string } }, @Param('rideId') rideId: string, @Body() body: { idempotencyKey?: string; location?: { lat: number; lng: number } }) {
    return this.bookingsService.startRide(rideId, req.user.customerId, body.idempotencyKey, body.location);
  }

  @Post('rides/:rideId/end')
  endRide(@Req() req: { user: { customerId: string } }, @Param('rideId') rideId: string, @Body() body: { idempotencyKey?: string; location?: { lat: number; lng: number } }) {
    return this.bookingsService.endRide(rideId, req.user.customerId, body.idempotencyKey, body.location);
  }

  @Get('rides/active')
  async activeRide(@Req() req: { user: { customerId: string } }) {
    const ride = await this.bookingsService.getActiveRide(req.user.customerId);
    return ride ?? undefined;
  }

  @Get('rides/history')
  history(@Req() req: { user: { customerId: string } }, @Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.bookingsService.getHistory(req.user.customerId, +page, +pageSize);
  }
}

@Controller('v1/admin')
@UseGuards(AuthGuard('jwt'), AdminGuard)
export class BookingsAdminController {
  constructor(private bookingsService: BookingsService) {}

  @Get('bookings')
  list(@Query('status') status?: string, @Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.bookingsService.adminList(status, +page, +pageSize);
  }

  @Get('rides/active')
  activeRides() {
    return this.bookingsService.getActiveRidesAdmin().then((items) => ({ items }));
  }
}
