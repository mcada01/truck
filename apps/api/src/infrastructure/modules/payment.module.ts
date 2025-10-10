import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { LoggerMiddleware } from '../../app/middlewares/logger.middleware';
import { PaymentService } from '../../domain/services/payment.service';
import { PaymentProvider } from '../providers/payment.provider';
import { AuthModule } from './auth.module';

@Module({
imports: [DatabaseModule, AuthModule],
providers: [PaymentService, ...PaymentProvider],
exports: [...PaymentProvider],
})
export class PaymentModule implements NestModule {
configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('payments');
  }
}
