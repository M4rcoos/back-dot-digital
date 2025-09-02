import { Injectable, NotFoundException } from '@nestjs/common';
import { Class, Status } from '@application/entities/class/class-entities';
import { ClassRepository } from '@application/repositories/class/class-repository';

interface UpdateClassRequest {
  classId: string;
  title?: string;
  description?: string;
  vacancies?: number;
  status?: Status;
  startDate?: Date;
  endDate?: Date;
}

interface UpdateClassResponse {
  class: Class;
}

@Injectable()
export class UpdateClass {
  constructor(private classRepository: ClassRepository) {}

  async execute(request: UpdateClassRequest): Promise<UpdateClassResponse> {
    const {
      classId,
      title,
      description,
      vacancies,
      status,
      startDate,
      endDate,
    } = request;

    const classEntity = await this.classRepository.findById(classId);

    if (!classEntity) {
      throw new NotFoundException('Turma não encontrada');
    }

    if (title) {
      classEntity.title = title;
    }

    if (description) {
      classEntity.description = description;
    }

    if (vacancies !== undefined) {
      classEntity.vacancies = vacancies;
    }

    if (status) {
      classEntity.status = status;
    }

    if (startDate) {
      classEntity.startDate = startDate;
    }

    if (endDate) {
      classEntity.endDate = endDate;
    }

    await this.classRepository.update(classEntity);

    return { class: classEntity };
  }
}
