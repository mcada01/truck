import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { AmenityParkingService } from '../../domain/services/amenity_parking.service';
import { AmenityParkingProvider } from '../providers/amenity_parking.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
providers: [AmenityParkingService, ...AmenityParkingProvider],
exports: [...AmenityParkingProvider],
})
export class AmenityParkingModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('amenitiesParkings');
  }
}
