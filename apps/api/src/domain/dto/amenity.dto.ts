import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class AmenityDto {
@ApiProperty()
@IsNotEmpty()
readonly name: string;
@ApiProperty({
required: false,
})
readonly icon: string;
}
