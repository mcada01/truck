import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { CollectionService } from '../../domain/services/collection.service';
import { CollectionProvider } from '../providers/collection.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
providers: [CollectionService, ...CollectionProvider],
exports: [...CollectionProvider],
})
export class CollectionModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('collections');
  }
}
