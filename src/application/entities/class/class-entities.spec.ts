import { BadRequestException } from '@nestjs/common';
import { Class, Status } from './class-entities';

describe('Class', () => {
  it('should create Class', () => {
    const createClass = new Class({
      courseId: '787977-948979-26269',
      description: 'classe de java',
      endDate: new Date(),
      startDate: new Date(),
      status: Status.DISPONIVEL,
      title: 'JAVANAUTO',
      vacancies: 5,
    });
    expect(createClass).toBeTruthy();
  });

  it('should not be able to create a class content with less than 3 characters in the title', () => {
    expect(() => {
      new Class({
        courseId: '787977-948979-26269',
        description: 'classe de java',
        endDate: new Date(),
        startDate: new Date(),
        status: Status.DISPONIVEL,
        title: 'JA',
        vacancies: 5,
      });
    }).toThrow(BadRequestException);
  });

  it('should not be able to create a class content with less than 10 characters in the description', () => {
    expect(() => {
      new Class({
        courseId: '787977-948979-26269',
        description: 'classe',
        endDate: new Date(),
        startDate: new Date(),
        status: Status.DISPONIVEL,
        title: 'JAVEIRO',
        vacancies: 5,
      });
    }).toThrow(BadRequestException);
  });
  it('It should not be possible to create a class with less than 0 vacancies', () => {
    expect(() => {
      new Class({
        courseId: '787977-948979-26269',
        description: 'classe',
        endDate: new Date(),
        startDate: new Date(),
        status: Status.DISPONIVEL,
        title: 'JAVEIRO',
        vacancies: 0,
      });
    }).toThrow(BadRequestException);
  });

  it('It should not be possible to create a class with a start date greater than the end date.', () => {
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000); // 1 dia antes
    expect(() => {
      new Class({
        courseId: '787977-948979-26269',
        description: 'classe',
        startDate: now, // hoje
        endDate: yesterday, // ontem -> inválido
        status: Status.DISPONIVEL,
        title: 'JAVEIRO',
        vacancies: 0,
      });
    }).toThrow(BadRequestException);
  });
});
