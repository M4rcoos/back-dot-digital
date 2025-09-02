import { Enrollment } from '@application/entities/enrollment/enrollment-entities';

export class EnrollmentViewModel {
  static toHTTP(enrollment: Enrollment) {
    return {
      id: enrollment.id,
      userId: enrollment.userId,
      classId: enrollment.classId,
      createdAt: enrollment.createdAt,
      updatedAt: enrollment.updatedAt,
    };
  }
}
