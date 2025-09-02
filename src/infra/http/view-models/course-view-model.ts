import { Course } from '@application/entities/course/course-entities';

export class CourseViewModel {
  static toHTTP(course: Course) {
    return {
      id: course.id,
      title: course.title,
      description: course.description,
      themes: course.themes,
      imageUrl: course.imageUrl,
    };
  }
}
