import { Injectable } from '@nestjs/common';
import { Course } from '@application/entities/course/course-entities';
import { CourseRepository } from '@application/repositories/course/course-repository';

interface Theme {
  id: string;
  name: string;
}

interface CreateCourseRequest {
  title: string;
  description: string;
  themes: Theme[];
  imageUrl: string;
}
interface CreateCourseResponse {
  course: Course;
}

@Injectable()
export class CreateCourse {
  constructor(private courseRepository: CourseRepository) {}

  async execute(request: CreateCourseRequest): Promise<CreateCourseResponse> {
    const { title, description, themes, imageUrl } = request;

    const course = new Course({
      title,
      description,
      themes,
      imageUrl,
    });

    await this.courseRepository.create(course);

    return { course };
  }
}
