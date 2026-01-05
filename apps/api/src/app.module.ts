import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppService } from './app.service';
import configuration from '../config/configuration';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './infrastructure/modules/user.module';
import { AuthModule } from './infrastructure/modules/auth.module';
import { RoleModule } from './infrastructure/modules/role.module';
import { PermissionModule } from './infrastructure/modules/permission.module';
import { PermissionRoleModule } from './infrastructure/modules/permission_role.module';
import { SessionModule } from './infrastructure/modules/session.module';
import { MailService } from './domain/services/mail.service';
import { AmenityModule } from './infrastructure/modules/amenity.module';
import { ParkingModule } from './infrastructure/modules/parking.module';
import { AmenityParkingModule } from './infrastructure/modules/amenity_parking.module';
import { LegalDocumentModule } from './infrastructure/modules/legal_document.module';
import { UserDocumentModule } from './infrastructure/modules/user_document.module';
import { VehicleModule } from './infrastructure/modules/vehicle.module';
import { BookingModule } from './infrastructure/modules/booking.module';
import { PaymentModule } from './infrastructure/modules/payment.module';
import { CollectionModule } from './infrastructure/modules/collection.module';
import { RatingModule } from './infrastructure/modules/rating.module';
import { ParkingImagesModule } from './infrastructure/modules/parking_images.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    AuthModule,
    UserModule,
    RoleModule,
    PermissionModule,
    PermissionRoleModule,
    SessionModule,
    AmenityModule,
    ParkingModule,
    AmenityParkingModule,
    LegalDocumentModule,
    UserDocumentModule,
    VehicleModule,
    BookingModule,
    PaymentModule,
    CollectionModule,
    RatingModule,
    ParkingImagesModule,
  ],
  providers: [AppService, MailService],
})
export class AppModule { }
