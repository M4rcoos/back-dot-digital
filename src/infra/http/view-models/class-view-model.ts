import { Class } from '@application/entities/class/class-entities';

export class ClassViewModel {
  static toHTTP(cls: Class) {
    return {
      id: cls.id,
      title: cls.title,
      description: cls.description,
      vacancies: cls.vacancies,
      status: cls.status,
      startDate: cls.startDate,
      endDate: cls.endDate,
    };
  }
}
