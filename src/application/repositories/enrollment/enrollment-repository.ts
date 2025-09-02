import { Enrollment } from '@application/entities/enrollment/enrollment-entities';

export abstract class EnrollmentRepository {
  abstract create(enrollment: Enrollment): Promise<void>;
  abstract findById(enrollmentId: string): Promise<Enrollment | null>;
  abstract findByUserIdAndClassId(
    userId: string,
    classId: string,
  ): Promise<Enrollment | null>;
  abstract findByUserId(userId: string): Promise<Enrollment[]>;
  abstract findWithClassAndCourseByUserId(
    userId: string,
  ): Promise<Enrollment[]>;
  abstract delete(enrollment: Enrollment): Promise<void>;
}
