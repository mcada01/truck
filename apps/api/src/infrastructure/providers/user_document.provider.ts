import { Connection } from 'typeorm';
import { UserDocument } from '../../domain/entities/user_document.entity';

export const UserDocumentProvider = [
{
provide: 'UserDocumentRepository',
useFactory: (connection: Connection) =>
      connection.getRepository(UserDocument),
    inject: ['DATABASE_CONNECTION'],
  },
];
