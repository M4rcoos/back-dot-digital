import { Class } from '@application/entities/class/class-entities';

export abstract class ClassRepository {
  abstract create(classEntity: Class): Promise<void>;
  abstract update(classEntity: Class): Promise<void>;
  abstract findById(classId: string): Promise<Class | null>;
  abstract delete(classEntity: Class): Promise<void>;
  abstract findByIdAndCourseId(
    classId: string,
    courseId: string,
  ): Promise<Class | null>;
  abstract findAvailableClasses(): Promise<Class[]>;
  abstract findAvailableClassesByTitle(title: string): Promise<Class[]>;
  abstract findAvailableClassesByThemes(themes: string[]): Promise<Class[]>;
  abstract findAvailableClassesByTitleAndThemes(
    title: string,
    themes: string[],
  ): Promise<Class[]>;
  abstract findAvailableClassById(classId: string): Promise<Class>;
}
