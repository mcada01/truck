import { Connection } from 'typeorm';
import { Collection } from '../../domain/entities/collection.entity';

export const CollectionProvider = [
{
provide: 'CollectionRepository',
useFactory: (connection: Connection) => connection.getRepository(Collection),
    inject: ['DATABASE_CONNECTION'],
  },
];
