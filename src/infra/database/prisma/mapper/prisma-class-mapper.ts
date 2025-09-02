import { Class } from '@application/entities/class/class-entities';
import { Class as PrismaClass } from '@prisma/client';
import { mapStatus } from '@application/mapper/map-status';

export class PrismaClassMapper {
  static toPrisma(classEntity: Class) {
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

  static toDomain(raw: PrismaClass): Class {
    return new Class({
      id: raw.id,
      title: raw.title,
      description: raw.description,
      vacancies: raw.vacancies,
      status: mapStatus(raw.status),
      startDate: raw.startDate,
      endDate: raw.endDate,
      courseId: raw.courseId,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }
}
