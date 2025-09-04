import { Course } from '@application/entities/course/course-entities';

export class CourseViewModel {
  static toHTTP(course: Course) {
    return {
      id: course.id,
      title: course.title,
      description: course.description,
      themes: course.themes.map(
        (t) => (typeof t === 'string' ? { id: t, name: t } : t), // aqui você ajusta
      ),
      imageUrl: course.imageUrl,
    };
  }
}
