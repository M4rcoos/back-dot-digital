import { Injectable, NotFoundException } from '@nestjs/common';
import { ClassRepository } from '@application/repositories/class/class-repository';
import { CourseRepository } from '@application/repositories/course/course-repository';

interface DeleteClassRequest {
  classId: string;
  courseId: string;
}

@Injectable()
export class DeleteClass {
  constructor(
    private classRepository: ClassRepository,
    private courseRepository: CourseRepository,
  ) {}

  async execute(request: DeleteClassRequest): Promise<void> {
    const { classId, courseId } = request;
    console.log('🚀 ~ DeleteClass ~ execute ~ courseId:', courseId);

    const classEntity = await this.classRepository.findByIdAndCourseId(
      classId,
      courseId,
    );
    console.log('🚀 ~ DeleteClass ~ execute ~ classEntity:', classEntity);

    if (!classEntity || classEntity.courseId !== courseId) {
      throw new NotFoundException('Turma não encontrada para este curso');
    }

    await this.classRepository.delete(classEntity);
  }
}
