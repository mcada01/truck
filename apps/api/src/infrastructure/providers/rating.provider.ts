import { Connection } from 'typeorm';
import { Rating } from '../../domain/entities/rating.entity';

export const RatingProvider = [
{
provide: 'RatingRepository',
useFactory: (connection: Connection) => connection.getRepository(Rating),
    inject: ['DATABASE_CONNECTION'],
  },
];
