import { Connection } from 'typeorm';
import { Payment } from '../../domain/entities/payment.entity';

export const PaymentProvider = [
{
provide: 'PaymentRepository',
useFactory: (connection: Connection) => connection.getRepository(Payment),
    inject: ['DATABASE_CONNECTION'],
  },
];
