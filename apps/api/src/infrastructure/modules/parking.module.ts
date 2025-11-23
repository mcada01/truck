import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { ParkingController } from '../../app/controllers/parking.controller';
import { ParkingService } from '../../domain/services/parking.service';
import { ParkingProvider } from '../providers/parking.provider';
import { AmenityParkingService } from '../../domain/services/amenity_parking.service';
import { AmenityParkingProvider } from '../providers/amenity_parking.provider';
import { ParkingImagesService } from '../../domain/services/parking_images.service';
import { ParkingImagesProvider } from '../providers/parking_images.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
controllers: [ParkingController],
providers: [ParkingService, AmenityParkingService, ParkingImagesService, ...ParkingImagesProvider, ...AmenityParkingProvider, ...ParkingProvider],
exports: [...ParkingProvider],
})
export class ParkingModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('parkings');
  }
}
