import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserBody {
  @ApiProperty({ description: 'Nome do usuário', example: 'Marcos Vinicius' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Email do usuário',
    example: 'marcos.vinicius@dotgroup.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;
}
