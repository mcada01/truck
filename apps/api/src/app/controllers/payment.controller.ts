import {
    Body,
Controller,
HttpCode,
Post,
Headers,
Res,
Req,
UseGuards,
} from '@nestjs/common';
import { Request as ExpressRequest, Response as ExpressResponse } from 'express';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaymentService } from '../../domain/services/payment.service';
import { AppPermissions } from '../enums/permission.enum';

@ApiTags('payments')
@Controller('payments')
export class PaymentController {
constructor(
    private readonly paymentService: PaymentService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreateBooking)
  @Post('create-checkout-session')
  async createCheckoutSession(
    @Body() body: { bookingId: number },
    @Req() req: ExpressRequest,
  ) {
    const user = (req as any).user as { idUser: number };

    return this.paymentService.createCheckoutSession(
      body.bookingId,
      user.idUser,
    );
  }

  @Post('webhook')
  @HttpCode(200)
  async webhook(
      @Req() req: ExpressRequest,
      @Headers('stripe-signature') signature: string,
  ) {
      console.log('🔥 ENTRÓ AL CONTROLLER');
      console.log('Signature:', signature);
      console.log('Body type:', Buffer.isBuffer(req.body));

      await this.paymentService.handleWebhook(req.body, signature);
      return { received: true };
  }

  @Post('verify-payment')
  async verify(@Body() body, @Req() req) {
      return this.paymentService.verifyPayment(body.sessionId, req.user.id);
  }

}
