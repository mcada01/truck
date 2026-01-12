import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { AmenityParking } from '../entities/amenity_parking.entity';
import { ParkingImages } from '../entities/parking_images.entity';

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
    @ApiProperty()
    @IsNotEmpty()
    cost: number;
    @ApiProperty()
    @IsNotEmpty()
    terms: boolean;
    @ApiProperty()
    @IsNotEmpty()
    amenitiesParkings: any;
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
    @ApiProperty({
    required: false,
    })
    images?: ParkingImages[];
    @ApiProperty({
    required: false,
    })
    deleteImages: number[];
    @ApiProperty({
    required: false,
    })
    published: boolean;
}