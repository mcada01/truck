import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Stripe from 'stripe';
import { Booking } from '../entities/booking.entity';
import { Payment } from '../entities/payment.entity';
import { Collection } from '../entities/collection.entity';
import { Parking } from '../entities/parking.entity';
import { UserService } from './user.service';
import { BookingStatus } from '../../app/enums/status.enum';

@Injectable()
export class PaymentService {
private stripe: Stripe;
private logger = new Logger('PaymentService');

constructor(
    @InjectRepository(Booking)
    private bookingRepo: Repository<Booking>,
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,
    @InjectRepository(Collection)
    private collectionRepo: Repository<Collection>,
    @InjectRepository(Parking)
    private parkingRepo: Repository<Parking>,
    private _serviceUser: UserService,
  ) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  }

  async createCheckoutSession(bookingId: number, total: number) {
      const session = await this.stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: { name: 'Parking Reservation' },
              unit_amount: total * 100, // en cents
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${process.env.FRONT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.FRONT_URL}/cancel`,
        client_reference_id: bookingId.toString(),
      });

      return session;
  }

  async handleWebhook(body: Buffer, signature: string) {
    let event: Stripe.Event;

    try {
      event = this.stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET,
      );
    } catch (err) {
      this.logger.error(`Webhook signature verification failed: ${err.message}`);
      throw new Error(`Webhook Error: ${err.message}`);
    }

    // Solo nos interesan los pagos exitosos
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const bookingId = Number(session.client_reference_id);

      const booking = await this.bookingRepo.findOneBy({ idBooking: bookingId });
      if (!booking) return;

      // 1️⃣ Payment
      await this.paymentRepo.save(
        this.paymentRepo.create({
          idBooking: bookingId,
          cus: session.customer as string,
        }),
      );

      // 2️⃣ Collection
      await this.collectionRepo.save(
        this.collectionRepo.create({
          idBooking: booking.idBooking,
          startDate: booking.startDate,
          endDate: booking.endDate,
          value: session.amount_total / 100,
        }),
      );

      // 3️⃣ Update booking status
      booking.status = BookingStatus.PAID;
      await this.bookingRepo.save(booking);

      this.logger.log(`Booking ${bookingId} PAID and confirmed`);

      const parking = await this.parkingRepo.findOneBy({ idParking: booking.idParking });

      const objMail = {
          mailTo: 'mcada0183@gmail.com', // admin parking
          title: `Booking ${bookingId} PAID and confirmed`,
          message: `
            <p>🔔 <strong>New paid booking</strong> for parking <strong>${parking.name}</strong></p>

            <p>
              📍 Current availability:
              <strong>${parking.availability}</strong> slots
            </p>

            <p>
              Please click the button below to confirm it:
            </p>

            <p>
              <a href="${process.env.APP_WEB}/bookings/${bookingId}"
                 style="
                   display:inline-block;
                   background:#1976d2;
                   color:#ffffff;
                   padding:12px 20px;
                   text-decoration:none;
                   border-radius:6px;
                   font-weight:bold;
                 ">
                Confirm booking
              </a>
            </p>
          `,
      };
      const response = await this._serviceUser.sendMailExample(objMail);
    }

    return { received: true };
  }
}
