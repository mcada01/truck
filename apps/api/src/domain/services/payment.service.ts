import { Injectable, Logger, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan, MoreThan } from 'typeorm';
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

  async createCheckoutSession(bookingId: number, userId: number) {
      const booking = await this.bookingRepo.findOne({
        where: { idBooking: bookingId },
        relations: ['parking'],
      });

      if (!booking) {
        throw new NotFoundException('Booking not found');
      }

      if (booking.idUser !== userId) {
        throw new ForbiddenException('This booking is not yours');
      }

      if (booking.status !== BookingStatus.PENDING_PAYMENT) {
        throw new BadRequestException(
          `Booking cannot be paid. Status: ${booking.status}`,
        );
      }

      if (booking.stripeSessionId) {
          throw new BadRequestException('Payment already initiated');
      }

      const user = await this._serviceUser.findOne({
        where: { idUser: booking.idUser }
      });

      const hours = (booking.endDate.getTime() - booking.startDate.getTime()) / (1000 * 60 * 60);
      const rounded = Math.ceil(hours);
      const amount = rounded * Number(booking.parking.cost) * 100; // 👈 cents

      // const amount = Math.round(hours * booking.parking.cost * 100); // cents
      console.log('hours:', hours);
      console.log('rounded:', rounded);
      console.log('cost:', booking.parking.cost);
      console.log('amount:', amount);
      const session = await this.stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: { name: 'Parking Reservation' },
              unit_amount: amount,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        // success_url: 'truck://paymentSuccess?session_id={CHECKOUT_SESSION_ID}',
        // cancel_url: 'truck://paymentCancel',
        success_url: 'https://example.com/success',
        cancel_url: 'https://example.com/cancel',
        // success_url: 'truck://paymentSuccess',
        // cancel_url: 'truck://paymentCancel',
        metadata: {
          bookingId: bookingId.toString(),
          userId: user.idUser,
          email: user.email_address
        },
      });

      booking.stripeSessionId = session.id;
      await this.bookingRepo.save(booking);

      return session;
  }

  async handleWebhook(body: Buffer, signature: string) {
      this.logger.warn('🔥 WEBHOOK HIT 🔥');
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

      console.log('STRIPE EVENT:', event.type);
      console.log('DATA:', event.data.object);

      if (!event.type.startsWith('checkout.session')) {
        return { received: true };
      }

      const session = event.data.object as Stripe.Checkout.Session;
      const bookingId = Number(session.metadata?.bookingId);

      if (!bookingId) {
        this.logger.warn(`Missing bookingId in session ${session.id}`);
        return { received: true };
      }

      const booking = await this.bookingRepo.findOneBy({ idBooking: bookingId });

      if (!booking) {
        this.logger.warn(`Booking ${bookingId} not found`);
        return { received: true };
      }

      if (booking.stripeSessionId !== session.id) {
        this.logger.warn(
          `Session mismatch for booking ${bookingId}. Expected ${booking.stripeSessionId}, got ${session.id}`,
        );
        return { received: true };
      }

      switch (event.type) {
        case 'checkout.session.completed': {
          if (booking.status === BookingStatus.PAID) {
            return { received: true };
          }

          await this.paymentRepo.save(
            this.paymentRepo.create({
              idBooking: bookingId,
              cus: session.customer as string,
            }),
          );

          await this.collectionRepo.save(
            this.collectionRepo.create({
              idBooking: booking.idBooking,
              startDate: booking.startDate,
              endDate: booking.endDate,
              value: session.amount_total! / 100,
            }),
          );

          booking.status = BookingStatus.PAID;
          await this.bookingRepo.save(booking);

          const parking = await this.parkingRepo.findOne({
            where: {idParking: booking.idParking},
            relations: ['user'],
          });

          await this._serviceUser.sendMailExample({
            mailTo: parking?.user?.email_address ?? 'mcada0183@gmail.com', // admin parking
            title: `Booking ${bookingId} PAID`,
            message: `<p>New paid booking for ${parking?.name}</p>`,
          });

          await this._serviceUser.sendMailExample({
            mailTo: session.metadata?.email ?? 'mcada0183@gmail.com', // driver
            title: 'Reservation confirmed',
            message: `<p>Your reservation at ${parking?.name} is confirmed</p>`,
          });

          this.logger.log(`✅ Booking ${bookingId} confirmed`);
          break;
        }

        case 'checkout.session.expired': {
          this.logger.log(`Booking expired!`);
          booking.status = BookingStatus.EXPIRED;
          booking.stripeSessionId = null;
          await this.bookingRepo.save(booking);
          break;
        }
      }

      return { received: true };
    }

    async verifyPayment(sessionId: string, userId: number) {
      const session = await this.stripe.checkout.sessions.retrieve(sessionId);

      if (session.payment_status !== 'paid') {
        throw new BadRequestException('Payment not completed');
      }

      const bookingId = Number(session.metadata.bookingId);

      const booking = await this.bookingRepo.findOneBy({ idBooking: bookingId });

      if (!booking || booking.idUser !== userId) {
        throw new ForbiddenException();
      }

      booking.status = BookingStatus.PAID;
      await this.bookingRepo.save(booking);

      return { success: true };
    }

}
