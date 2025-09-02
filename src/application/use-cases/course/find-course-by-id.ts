import { Injectable, NotFoundException } from '@nestjs/common';
import { Course } from '@application/entities/course/course-entities';
import { CourseRepository } from '@application/repositories/course/course-repository';

interface FindCourseByIdRequest {
  courseId: string;
}

interface FindCourseByIdResponse {
  course: Course;
}

@Injectable()
export class FindCourseById {
  constructor(private courseRepository: CourseRepository) {}

  async execute(
    request: FindCourseByIdRequest,
  ): Promise<FindCourseByIdResponse> {
    const { courseId } = request;

    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new NotFoundException('Curso não encontrado');
    }

    return { course };
  }
}
