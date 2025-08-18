import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class UserDocumentDto {
    @ApiProperty()
    @IsNotEmpty()
    readonly idUser: number;
    @ApiProperty()
    @IsNotEmpty()
    readonly idLegalDocument: number;
    @ApiProperty({
    required: false,
    })
    isApproved: boolean;
}
