import { Connection } from 'typeorm';
import { AmenityParking } from '../../domain/entities/amenity_parking.entity';

export const AmenityParkingProvider = [
{
provide: 'AmenityParkingRepository',
useFactory: (connection: Connection) =>
      connection.getRepository(AmenityParking),
    inject: ['DATABASE_CONNECTION'],
  },
];
