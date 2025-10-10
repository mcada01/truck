import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class PaymentDto {
@ApiProperty()
@IsNotEmpty()
readonly cus: string;
@ApiProperty()
@IsNotEmpty()
idBooking: number;
}
