import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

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
}