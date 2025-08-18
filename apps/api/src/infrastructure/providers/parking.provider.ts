import { Connection } from 'typeorm';
import { Parking } from '../../domain/entities/parking.entity';

export const ParkingProvider = [
{
provide: 'ParkingRepository',
useFactory: (connection: Connection) =>
      connection.getRepository(Parking),
    inject: ['DATABASE_CONNECTION'],
  },
];
