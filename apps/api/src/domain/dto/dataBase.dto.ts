import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class DataBaseDto {
    @ApiProperty()
    @IsNotEmpty()
    readonly idAccount: number;
    @ApiProperty()
    @IsNotEmpty()
    idBaseField: number;
    @ApiProperty({
        required: false,
    })
    isEditable: boolean;
}
