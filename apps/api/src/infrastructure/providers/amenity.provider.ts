import { Connection } from 'typeorm';
import { Amenity } from '../../domain/entities/amenity.entity';

export const AmenityProvider = [
{
provide: 'AmenityRepository',
useFactory: (connection: Connection) =>
      connection.getRepository(Amenity),
    inject: ['DATABASE_CONNECTION'],
  },
];
