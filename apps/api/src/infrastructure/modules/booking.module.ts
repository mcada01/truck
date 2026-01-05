import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { BookingCron } from '../../cronjobs/booking.cron';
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
import { MailModule } from './mail.module';
import { MailService } from 'src/domain/services/mail.service';
import { PermissionRoleService } from 'src/domain/services/permission_role.service';
import { PermissionRoleProvider } from '../providers/permission_role.provider';

@Module({
imports: [DatabaseModule, AuthModule, MailModule],
controllers: [BookingController],
providers: [BookingService, BookingCron, ParkingService, UserService, MailService, PermissionRoleService, ...PermissionRoleProvider, ...UserProvider, ...ParkingProvider, ...BookingProvider],
exports: [...BookingProvider],
})
export class BookingModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('bookings');
  }
}
