import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { BookingStatus } from '../../app/enums/status.enum';

export class BookingDto {
    @ApiProperty()
    @IsNotEmpty()
    startDate: Date;
    @ApiProperty()
    @IsNotEmpty()
    endDate: Date;
    @ApiProperty()
    @IsNotEmpty()
    totalHours: number;
    @ApiProperty({
    required: false,
    })
    isCancel: boolean;
    @ApiProperty()
    @IsNotEmpty()
    idUser: number;
    @ApiProperty()
    @IsNotEmpty()
    idParking: number;
    @ApiProperty()
    @IsNotEmpty()
    status: BookingStatus;
    @ApiProperty({
    required: false,
    })
    expiresAt: Date;
    @ApiProperty({
    required: false,
    })
    stripeSessionId?: string;
}