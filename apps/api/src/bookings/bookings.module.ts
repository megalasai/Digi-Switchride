import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { Booking, BookingSchema, Payment, PaymentSchema, Promotion, PromotionSchema, Ride, RideSchema } from '../schemas/booking.schema';
import { Customer, CustomerSchema, KycSubmission, KycSubmissionSchema } from '../schemas/customer.schema';
import { Vehicle, VehicleSchema } from '../schemas/fleet.schema';
import { RentalPlan, RentalPlanSchema } from '../schemas/rental.schema';
import { IoTModule } from '../iot/iot.module';
import { EngagementModule } from '../engagement/engagement.module';
import { PaymentsModule } from '../payments/payments.module';
import { BookingsController, BookingsAdminController, PublicWebsiteBookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';

@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
      { name: Booking.name, schema: BookingSchema },
      { name: Ride.name, schema: RideSchema },
      { name: Customer.name, schema: CustomerSchema },
      { name: Vehicle.name, schema: VehicleSchema },
      { name: Promotion.name, schema: PromotionSchema },
      { name: Payment.name, schema: PaymentSchema },
      { name: RentalPlan.name, schema: RentalPlanSchema },
      { name: KycSubmission.name, schema: KycSubmissionSchema },
    ]),
    IoTModule,
    EngagementModule,
    PaymentsModule,
  ],
  controllers: [PublicWebsiteBookingsController, BookingsController, BookingsAdminController],
  providers: [BookingsService],
  exports: [BookingsService],
})
export class BookingsModule {}
