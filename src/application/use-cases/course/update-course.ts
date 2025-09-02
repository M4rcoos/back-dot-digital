import { Course } from '@application/entities/course/course-entities';
import { CourseRepository } from '@application/repositories/course/course-repository';
import { Injectable, NotFoundException } from '@nestjs/common';

interface UpdateCourseRequest {
  id: string;
  title?: string;
  description?: string;
  themes: Theme[];
  imageUrl?: string;
}

interface Theme {
  id: string;
  name: string;
}

interface UpdateCourseResponse {
  course: Course;
}

@Injectable()
export class UpdateCourse {
  constructor(private courseRepository: CourseRepository) {}

  async execute(request: UpdateCourseRequest): Promise<UpdateCourseResponse> {
    console.log('🚀 ~ UpdateCourse ~ execute ~ request:', request);
    const course = await this.courseRepository.findById(request.id);
    console.log('🚀 ~ UpdateCourse ~ execute ~ course:', course);

    if (!course) {
      throw new NotFoundException('Curso não encontrado');
    }
    console.log('passou');
    if (request.title) course.title = request.title;
    if (request.description) course.description = request.description;
    if (request.themes) course.themes = request.themes;
    if (request.imageUrl) course.imageUrl = request.imageUrl;

    await this.courseRepository.update(course);

    return { course };
  }
}
