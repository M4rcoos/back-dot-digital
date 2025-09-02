import {
  IsDate,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';
import { Status } from '@application/entities/class/class-entities';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClassBody {
  @ApiProperty({ description: 'Título da turma', example: 'Turma 01 - React' })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Descrição da turma',
    example: 'Turma de React para iniciantes',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({ description: 'Número de vagas disponíveis', example: 30 })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  vacancies: number;

  @ApiProperty({
    description: 'Status da turma',
    enum: ['DISPONIVEL', 'ENCERRADO'],
    example: 'DISPONIVEL',
  })
  @IsNotEmpty()
  @IsEnum(['DISPONIVEL', 'ENCERRADO'])
  status: Status;

  @ApiProperty({
    description: 'Data de início da turma',
    example: '2025-10-01T00:00:00Z',
  })
  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  startDate: Date;

  @ApiProperty({
    description: 'Data de término da turma',
    example: '2025-12-01T00:00:00Z',
  })
  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  endDate: Date;

  @ApiProperty({
    description: 'ID do curso associado à turma',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsNotEmpty()
  @IsUUID()
  courseId: string;
}
