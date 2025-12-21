import Stripe from 'stripe';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StripeService {
    private stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

    async createCheckoutSession(data: {
        amount: number;
        bookingId: string;
    }) {
        return this.stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          mode: 'payment',
          line_items: [
            {
              price_data: {
                currency: 'usd',
                product_data: {
                  name: 'Parking reservation',
                },
                unit_amount: data.amount * 100, // cents
              },
              quantity: 1,
            },
          ],
          success_url: `${process.env.FRONT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${process.env.FRONT_URL}/payment-cancel`,
          metadata: {
            bookingId: data.bookingId,
          },
        });
    }

    handleWebhook(req: any, signature: string) {
        const event = this.stripe.webhooks.constructEvent(
          req.body,
          signature,
          process.env.STRIPE_WEBHOOK_SECRET!,
        );

        if (event.type === 'checkout.session.completed') {
          const session: any = event.data.object;

          const bookingId = session.metadata.bookingId;

          // ✅ AQUÍ es donde:
          // - Guardas Booking
          // - Guardas Payment
          // - Creas Collection
          // - Envías notificaciones
        }

        return { received: true };
    }
}
