import { IsArray, IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CourseTheme } from '../enum/theme';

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
    enum: CourseTheme,
    isArray: true,
    example: [CourseTheme.INOVACAO, CourseTheme.TECNOLOGIA],
  })
  @IsNotEmpty()
  @IsArray()
  @IsEnum(CourseTheme, { each: true })
  themes: CourseTheme[];

  @ApiProperty({
    description: 'URL da imagem do curso',
    example: 'https://example.com/image.jpg',
  })
  @IsNotEmpty()
  @IsString()
  imageUrl: string;
}
