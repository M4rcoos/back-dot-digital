import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Enrollment } from '@application/entities/enrollment/enrollment-entities';
import { EnrollmentRepository } from '@application/repositories/enrollment/enrollment-repository';
import { UserRepository } from '@application/repositories/user/user-repository';
import { ClassRepository } from '@application/repositories/class/class-repository';

interface EnrollUserRequest {
  userId: string;
  classId: string;
}

interface EnrollUserResponse {
  enrollment: Enrollment;
}

@Injectable()
export class EnrollUser {
  constructor(
    private enrollmentRepository: EnrollmentRepository,
    private userRepository: UserRepository,
    private classRepository: ClassRepository,
  ) {}

  async execute(request: EnrollUserRequest): Promise<EnrollUserResponse> {
    const { userId, classId } = request;

    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const classEntity =
      await this.classRepository.findAvailableClassById(classId);

    classEntity.checkAvailable();

    // Verificar se o usuário já está matriculado em alguma turma do mesmo curso
    const userEnrollments =
      await this.enrollmentRepository.findWithClassAndCourseByUserId(userId);

    //METODO (some) verifica se pelo menos um elemento do array satisfaz uma condição
    const isAlreadyEnrolledInThisClass = userEnrollments.some(
      (enrollment) => enrollment.classId === classId,
    );

    if (isAlreadyEnrolledInThisClass) {
      throw new BadRequestException('Usuário já está matriculado nessa turma');
    }

    const enrollment = new Enrollment({
      userId,
      classId,
    });

    await this.enrollmentRepository.create(enrollment);

    return { enrollment };
  }
}
