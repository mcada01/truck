import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { AmenityController } from '../../app/controllers/amenity.controller';
import { AmenityService } from '../../domain/services/amenity.service';
import { AmenityProvider } from '../providers/amenity.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
controllers: [AmenityController],
providers: [AmenityService, ...AmenityProvider],
exports: [...AmenityProvider],
})
export class AmenityModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('amenities');
  }
}
