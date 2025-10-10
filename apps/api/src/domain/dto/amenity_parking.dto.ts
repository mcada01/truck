import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class AmenityParkingDto {
@ApiProperty()
@IsNotEmpty()
readonly idAmenity: number;
@ApiProperty()
@IsNotEmpty()
readonly idParking: number;
}
