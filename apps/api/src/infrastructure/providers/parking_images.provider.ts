import { Connection } from 'typeorm';
import { ParkingImages } from '../../domain/entities/parking_images.entity';

export const ParkingImagesProvider = [
{
provide: 'ParkingImagesRepository',
useFactory: (connection: Connection) =>
      connection.getRepository(ParkingImages),
    inject: ['DATABASE_CONNECTION'],
  },
];
