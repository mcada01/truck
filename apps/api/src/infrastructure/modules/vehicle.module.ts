import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { VehicleController } from '../../app/controllers/vehicle.controller';
import { VehicleService } from '../../domain/services/vehicle.service';
import { VehicleProvider } from '../providers/vehicle.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
controllers: [VehicleController],
providers: [VehicleService, ...VehicleProvider],
exports: [...VehicleProvider],
})
export class VehicleModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('vehicles');
  }
}
