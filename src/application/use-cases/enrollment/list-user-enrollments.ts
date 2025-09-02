import { Injectable, NotFoundException } from '@nestjs/common';
import { EnrollmentRepository } from '@application/repositories/enrollment/enrollment-repository';
import { UserRepository } from '@application/repositories/user/user-repository';

interface ListUserEnrollmentsRequest {
  userId: string;
}

export interface EnrollmentWithCourseInfo {
  enrollmentId: string;
  classId: string;
  className: string;
  status: string;
  description: string;
  courseId: string;
  courseName: string;
}

interface ListUserEnrollmentsResponse {
  enrollments: EnrollmentWithCourseInfo[];
}

@Injectable()
export class ListUserEnrollments {
  constructor(
    private enrollmentRepository: EnrollmentRepository,
    private userRepository: UserRepository,
  ) {}

  async execute(
    request: ListUserEnrollmentsRequest,
  ): Promise<ListUserEnrollmentsResponse> {
    const { userId } = request;

    // Verifica se o usuário existe
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    // Busca as matrículas com includes de turma e curso
    const enrollments =
      await this.enrollmentRepository.findWithClassAndCourseByUserId(userId);

    const enrollmentsWithInfo: EnrollmentWithCourseInfo[] = enrollments
      .filter((enrollment) => enrollment.class?.course) // garante que o include veio
      .map((enrollment) => ({
        enrollmentId: enrollment.id,
        classId: enrollment.class!.id,
        className: enrollment.class!.name,
        description: enrollment.class.id,
        status: enrollment.class.status,
        courseId: enrollment.class!.course!.id,
        courseName: enrollment.class!.course!.title,
      }));
    console.log(
      '🚀 ~ ListUserEnrollments ~ execute ~ enrollmentsWithInfo:',
      enrollmentsWithInfo,
    );

    return { enrollments: enrollmentsWithInfo };
  }
}
