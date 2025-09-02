import { Injectable, NotFoundException } from '@nestjs/common';
import { CourseRepository } from '@application/repositories/course/course-repository';

interface DeleteCourseRequest {
  courseId: string;
}

@Injectable()
export class DeleteCourse {
  constructor(private courseRepository: CourseRepository) {}

  async execute(request: DeleteCourseRequest): Promise<void> {
    const { courseId } = request;

    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new NotFoundException('Curso não foi encontrado.');
    }
    await this.courseRepository.delete(course);
  }
}
