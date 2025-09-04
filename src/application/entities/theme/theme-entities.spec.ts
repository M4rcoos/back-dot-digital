import { BadRequestException } from '@nestjs/common';
import { Theme } from './theme-entities';

describe('Theme', () => {
  it('should be able to create a theme', () => {
    const theme = new Theme({
      name: 'Marketing',
    });
    expect(theme).toBeTruthy();
  });
  it('should not be able to create a course content with less than 3 characters in the title', () => {
    expect(() => {
      new Theme({ name: 'Ma' }); // menos de 3 caracteres
    }).toThrow(BadRequestException);
  });
});
