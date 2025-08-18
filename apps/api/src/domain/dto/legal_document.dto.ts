import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class LegalDocumentDto {
@ApiProperty()
@IsNotEmpty()
readonly name: string;
}
