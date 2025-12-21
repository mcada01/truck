import {
    Body,
Controller,
HttpCode,
Post,
Headers,
Req,
Response,
UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Request, Response as ExpressResponse } from 'express';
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
  public async createCheckoutSession(
    @Response() res: ExpressResponse,
    @Body() body: { bookingId: number; total: number },
  ) {
    const { bookingId, total } = body;

    const session =
      await this.paymentService.createCheckoutSession(
        bookingId,
        total,
      );

    return res.status(200).json({
      url: session.url,
    });
  }

  @Post('webhook')
  @HttpCode(200)
  public async webhook(
    @Req() req: Request,
    @Response() res: ExpressResponse,
    @Headers('stripe-signature') signature: string,
  ) {
    try {
      await this.paymentService.handleWebhook(req.body, signature);

      return res.status(200).json({ received: true });
    } catch (error) {
      return res
        .status(400)
        .json({ message: `Webhook Error: ${error.message}` });
    }
  }
}
