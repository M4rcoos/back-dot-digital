import { Course } from '@application/entities/course/course-entities';

export abstract class CourseRepository {
  abstract create(course: Course): Promise<void>;
  abstract update(course: Course): Promise<void>;
  abstract findById(courseId: string): Promise<Course | null>;
  abstract delete(course: Course): Promise<void>;
}
