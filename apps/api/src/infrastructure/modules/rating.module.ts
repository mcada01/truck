import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { RatingController } from '../../app/controllers/rating.controller';
import { RatingService } from '../../domain/services/rating.service';
import { RatingProvider } from '../providers/rating.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
controllers: [RatingController],
providers: [RatingService, ...RatingProvider],
exports: [...RatingProvider],
})
export class RatingModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('ratings');
  }
}
