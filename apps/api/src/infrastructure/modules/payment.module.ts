import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { PaymentController } from '../../app/controllers/payment.controller';
import { PaymentService } from '../../domain/services/payment.service';
import { PaymentProvider } from '../providers/payment.provider';
import { BookingService } from '../../domain/services/booking.service';
import { BookingProvider } from '../providers/booking.provider';
import { CollectionService } from '../../domain/services/collection.service';
import { CollectionProvider } from '../providers/collection.provider';
import { UserService } from '../../domain/services/user.service';
import { MailService } from '../../domain/services/mail.service';
import { PermissionRoleService } from '../../domain/services/permission_role.service';
import { PermissionRoleProvider } from '../providers/permission_role.provider';
import { AuthModule } from './auth.module';
import { ParkingModule } from './parking.module';
import { ParkingService } from '../../domain/services/parking.service';

@Module({
imports: [DatabaseModule, AuthModule, ParkingModule],
controllers: [PaymentController],
providers: [PaymentService, BookingService, CollectionService, UserService, MailService, PermissionRoleService, ParkingService, ...PermissionRoleProvider, ...CollectionProvider, ...BookingProvider, ...PaymentProvider],
exports: [...PaymentProvider],
})
export class PaymentModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('payments');
  }
}
