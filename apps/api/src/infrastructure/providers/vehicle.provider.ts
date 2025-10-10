import { Connection } from 'typeorm';
import { Vehicle } from '../../domain/entities/vehicle.entity';

export const VehicleProvider = [
{
provide: 'VehicleRepository',
useFactory: (connection: Connection) => connection.getRepository(Vehicle),
    inject: ['DATABASE_CONNECTION'],
  },
];
