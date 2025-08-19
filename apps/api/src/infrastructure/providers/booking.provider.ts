import { Connection } from 'typeorm';
import { Booking } from '../../domain/entities/booking.entity';

export const BookingProvider = [
{
provide: 'BookingRepository',
useFactory: (connection: Connection) => connection.getRepository(Booking),
    inject: ['DATABASE_CONNECTION'],
  },
];
