import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { LegalDocumentController } from '../../app/controllers/legal_document.controller';
import { LegalDocumentService } from '../../domain/services/legal_document.service';
import { LegalDocumentProvider } from '../providers/legal_document.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
controllers: [LegalDocumentController],
providers: [LegalDocumentService, ...LegalDocumentProvider],
exports: [...LegalDocumentProvider],
})
export class LegalDocumentModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('legalDocuments');
  }
}
