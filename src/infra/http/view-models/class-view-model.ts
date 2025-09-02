import { Class } from '@application/entities/class/class-entities';

export class ClassViewModel {
  static toHTTP(classEntity: Class) {
    return {
      id: classEntity.id,
      title: classEntity.title,
      description: classEntity.description,
      vacancies: classEntity.vacancies,
      status: classEntity.status,
      startDate: classEntity.startDate,
      endDate: classEntity.endDate,
      courseId: classEntity.courseId,
      createdAt: classEntity.createdAt,
      updatedAt: classEntity.updatedAt,
    };
  }
}