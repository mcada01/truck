import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { AmenityParking } from '../entities/amenity_parking.entity';

export class ParkingDto {
    @ApiProperty()
    @IsNotEmpty()
    readonly name: string;
    @ApiProperty()
    @IsNotEmpty()
    location: string;
    @ApiProperty()
    @IsNotEmpty()
    availability: number;
    @ApiProperty({
    required: false,
    })
    image: string;
    @ApiProperty()
    @IsNotEmpty()
    cost: number;
    @ApiProperty()
    @IsNotEmpty()
    terms: boolean;
    @ApiProperty()
    @IsNotEmpty()
    amenitiesParkings: AmenityParking[];
    @ApiProperty({
    required: false,
    })
    latitude: number;
    @ApiProperty({
    required: false,
    })
    longitude: number;
    @ApiProperty({
    required: false,
    })
    comment: string;
}