import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { BookingController } from '../../app/controllers/booking.controller';
import { BookingService } from '../../domain/services/booking.service';
import { BookingProvider } from '../providers/booking.provider';
import { ParkingService } from '../../domain/services/parking.service';
import { ParkingProvider } from '../providers/parking.provider';
import { UserService } from '../../domain/services/user.service';
import { UserProvider } from '../providers/user.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
controllers: [BookingController],
providers: [BookingService, ParkingService, UserService, ...UserProvider, ...ParkingProvider, ...BookingProvider],
exports: [...BookingProvider],
})
export class BookingModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('bookings');
  }
}
