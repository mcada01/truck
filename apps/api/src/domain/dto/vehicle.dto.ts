import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class VehicleDto {
    @ApiProperty()
    @IsNotEmpty()
    readonly brand: string;
    @ApiProperty()
    @IsNotEmpty()
    model: string;
    @ApiProperty()
    @IsNotEmpty()
    year: number;
    @ApiProperty()
    @IsNotEmpty()
    licensePlate: string;
    @ApiProperty()
    @IsNotEmpty()
    idUser: number;
}
