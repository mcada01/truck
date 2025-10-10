import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class RatingDto {
@ApiProperty()
@IsNotEmpty()
idUser: number;
@ApiProperty()
@IsNotEmpty()
idBooking: number;
@ApiProperty()
@IsNotEmpty()
points: number;
@ApiProperty({
required: false,
})
comments: string;
@ApiProperty({
required: false,
})
isApproved: boolean;
@ApiProperty({
required: false,
})
idApprovedBy: number;
}
