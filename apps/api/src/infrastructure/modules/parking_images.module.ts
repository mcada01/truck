import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { ParkingImagesService } from '../../domain/services/parking_images.service';
import { ParkingImagesProvider } from '../providers/parking_images.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
providers: [ParkingImagesService, ...ParkingImagesProvider],
exports: [...ParkingImagesProvider],
})
export class ParkingImagesModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('parkingImages');
  }
}
