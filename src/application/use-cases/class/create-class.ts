import { Injectable, NotFoundException } from '@nestjs/common';
import { Class, Status } from '@application/entities/class/class-entities';
import { ClassRepository } from '@application/repositories/class/class-repository';
import { CourseRepository } from '@application/repositories/course/course-repository';

interface CreateClassRequest {
  title: string;
  description: string;
  vacancies: number;
  status: Status;
  startDate: Date;
  endDate: Date;
  courseId: string;
}

interface CreateClassResponse {
  class: Class;
}

@Injectable()
export class CreateClass {
  constructor(
    private classRepository: ClassRepository,
    private courseRepository: CourseRepository,
  ) {}

  async execute(request: CreateClassRequest): Promise<CreateClassResponse> {
    const {
      title,
      description,
      vacancies,
      status,
      startDate,
      endDate,
      courseId,
    } = request;

    // Verificar se o curso existe
    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new NotFoundException('Curso não existe');
    }

    const classEntity = new Class({
      title,
      description,
      vacancies,
      status,
      startDate,
      endDate,
      courseId,
    });

    await this.classRepository.create(classEntity);

    return { class: classEntity };
  }
}
