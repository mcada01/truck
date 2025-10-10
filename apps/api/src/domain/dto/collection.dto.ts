import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CollectionDto {
@ApiProperty({
required: false,
})
startDate: Date;
@ApiProperty({
required: false,
})
endDate: Date;
@ApiProperty({
required: false,
})
value: number;
@ApiProperty({
required: false,
})
sendMessage: boolean;
@ApiProperty()
@IsNotEmpty()
idBooking: number;
}
