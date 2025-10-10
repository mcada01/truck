import { Connection } from 'typeorm';
import { LegalDocument } from '../../domain/entities/legal_document.entity';

export const LegalDocumentProvider = [
{
provide: 'LegalDocumentRepository',
useFactory: (connection: Connection) =>
      connection.getRepository(LegalDocument),
    inject: ['DATABASE_CONNECTION'],
  },
];
