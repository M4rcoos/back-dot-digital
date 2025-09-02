import { BadRequestException } from '@nestjs/common';
import { Course } from './course-entities';

describe('Course', () => {
  it('should be able to create a Course', () => {
    const course = new Course({
      description: 'Curso novo de Java',
      imageUrl: 'https://example.jpg',
      themes: ['agro'],
      title: 'Java avançado',
    });
    expect(course).toBeTruthy();
  });

  it('should not be able to create a course content with less than 3 characters in the title', () => {
    expect(() => {
      new Course({
        title: 'VO', // inválido: < 3 caracteres
        description: 'Curso de testes',
        imageUrl: 'IMAGE.JPG',
        themes: ['agro'],
      });
    }).toThrow(BadRequestException);
  });
  it('should not be able to create course content without a theme', () => {
    expect(() => {
      new Course({
        title: 'VO',
        description: 'Curso de testes',
        imageUrl: 'IMAGE.JPG',
        themes: [],
      });
    }).toThrow(BadRequestException);
  });
});
