import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class UserDto {
  @ApiProperty()
  @IsNotEmpty()
  first_name: string;
  @ApiProperty()
  @IsNotEmpty()
  last_name: string;
  @ApiProperty()
  @IsNotEmpty()
  phone_number: number;
  @ApiProperty()
  @IsNotEmpty()
  email_address: string;
  @ApiProperty({
  required: false,
  })
  age: number;
  @ApiProperty({
  required: false,
  })
  purchase_parking_pass: string;
  @ApiProperty()
  @IsNotEmpty()
  gender: string;
  @ApiProperty()
  @IsNotEmpty()
  password: string;
  @ApiProperty()
  @IsNotEmpty()
  username: string;
  @ApiProperty({
  required: false,
  })
  birthdate: Date;
  @ApiProperty()
  @IsNotEmpty()
  idRole: number;
  @ApiProperty({
  required: false,
  })
  isBlocked: boolean;
}
