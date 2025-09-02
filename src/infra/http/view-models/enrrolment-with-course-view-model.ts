import { EnrollmentWithCourseInfo } from '@application/use-cases/enrollment/list-user-enrollments';

export class EnrollmentWithCourseInfoViewModel {
  static toHTTP(enrollment: EnrollmentWithCourseInfo) {
    return {
      enrollmentId: enrollment.enrollmentId,
      classId: enrollment.classId,
      className: enrollment.className,
      status: enrollment.status,
      courseId: enrollment.courseId,
      courseName: enrollment.courseName,
    };
  }
}
