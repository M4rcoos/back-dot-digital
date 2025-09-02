import {
  IsDate,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Status } from '@application/entities/class/class-entities';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateClassBody {
  @ApiProperty({
    description: 'Titulo da turma',
    required: false,
    example: 'Turma 01 - Curso basico',
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({
    description: 'Descrição da turma',
    required: false,
    example: 'Aprenda o Básico sobre tecnologia',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Número de vagas disponíveis',
    required: false,
    example: 10,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  vacancies?: number;

  @IsOptional()
  @IsEnum(Status)
  @ApiProperty({
    description: 'Status da turma',
    required: false,
    enum: Status,
    example: Status.DISPONIVEL,
  })
  status?: Status;

  @ApiProperty({
    description: 'Data de início da turma',
    required: false,
    example: '2025-11-01T00:00:00Z',
  })
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  startDate?: Date;

  @ApiProperty({
    description: 'Data de término da turma',
    required: false,
    example: '2025-12-01T00:00:00Z',
  })
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  endDate?: Date;
}
