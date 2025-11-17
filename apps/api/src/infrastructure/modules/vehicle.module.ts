import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { VehicleController } from '../../app/controllers/vehicle.controller';
import { VehicleService } from '../../domain/services/vehicle.service';
import { VehicleProvider } from '../providers/vehicle.provider';
import { MailModule } from './mail.module';
import { MailService } from 'src/domain/services/mail.service';
import { UserService } from '../../domain/services/user.service';
import { UserProvider } from '../providers/user.provider';
import { PermissionRoleService } from 'src/domain/services/permission_role.service';
import { PermissionRoleProvider } from '../providers/permission_role.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule, MailModule],
controllers: [VehicleController],
providers: [VehicleService, UserService, MailService, PermissionRoleService, ...PermissionRoleProvider, ...UserProvider, ...VehicleProvider],
exports: [...VehicleProvider],
})
export class VehicleModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('vehicles');
  }
}
