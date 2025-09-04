import { IsArray, IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourseDto {
  @ApiProperty({
    description: 'Título do curso',
    example: 'Desenvolvimento Web com React',
  })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Descrição do curso',
    example: 'Curso completo de desenvolvimento web com React',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    description: 'Temas do curso',
    isArray: true,
    example: [
      '278ef4bb-92cd-4f8a-a7a8-7c8d6f569c7e',
      'a9cb58de-bf8c-4b42-9a6a-4c631a376af8',
    ],
  })
  @IsNotEmpty()
  @IsArray()
  @IsUUID('4', { each: true })
  themes: string[];

  @ApiProperty({
    description: 'URL da imagem do curso',
    example: 'https://example.com/image.jpg',
  })
  @IsNotEmpty()
  @IsString()
  imageUrl: string;
}
