import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class RecoverPasswordDto {
  @ApiProperty()
  @IsNotEmpty()
  readonly token: string;
  @ApiProperty()
  @IsNotEmpty()
  readonly password: string;
}
