import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { UserDocumentService } from '../../domain/services/user_document.service';
import { UserDocumentProvider } from '../providers/user_document.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
providers: [UserDocumentService, ...UserDocumentProvider],
exports: [...UserDocumentProvider],
})
export class UserDocumentModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('usersDocuments');
  }
}
