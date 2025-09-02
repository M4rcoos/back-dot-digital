import { PrismaService } from '../prisma.service';
import { Injectable } from '@nestjs/common';
import { Enrollment } from '@application/entities/enrollment/enrollment-entities';
import { EnrollmentRepository } from '@application/repositories/enrollment/enrollment-repository';

@Injectable()
export class PrismaEnrollmentRepository implements EnrollmentRepository {
  constructor(private prisma: PrismaService) {}

  async create(enrollment: Enrollment): Promise<void> {
    await this.prisma.enrollment.create({
      data: {
        id: enrollment.id,
        userId: enrollment.userId,
        classId: enrollment.classId,
        createdAt: enrollment.createdAt,
        updatedAt: enrollment.updatedAt,
      },
    });
  }

  async findById(enrollmentId: string): Promise<Enrollment | null> {
    const enrollment = await this.prisma.enrollment.findUnique({
      where: { id: enrollmentId },
    });

    if (!enrollment) {
      return null;
    }

    return new Enrollment({
      id: enrollment.id,
      userId: enrollment.userId,
      classId: enrollment.classId,
      createdAt: enrollment.createdAt,
      updatedAt: enrollment.updatedAt,
    });
  }
  async findWithClassAndCourseByUserId(userId: string): Promise<Enrollment[]> {
    const enrollments = await this.prisma.enrollment.findMany({
      where: { userId },
      include: {
        class: {
          include: {
            course: true,
          },
        },
      },
    });

    return enrollments.map((enrollment) => {
      return new Enrollment({
        id: enrollment.id,
        userId: enrollment.userId,
        classId: enrollment.classId,
        class: {
          id: enrollment.class.id,
          name: enrollment.class.title,
          status: enrollment.class.status,
          course: {
            id: enrollment.class.course.id,
            title: enrollment.class.course.title,
          },
        },
        createdAt: enrollment.createdAt,
        updatedAt: enrollment.updatedAt,
      });
    });
  }

  async findByUserIdAndClassId(
    userId: string,
    classId: string,
  ): Promise<Enrollment | null> {
    const enrollment = await this.prisma.enrollment.findFirst({
      where: {
        userId,
        classId,
      },
    });

    if (!enrollment) {
      return null;
    }

    return new Enrollment({
      id: enrollment.id,
      userId: enrollment.userId,
      classId: enrollment.classId,
      createdAt: enrollment.createdAt,
      updatedAt: enrollment.updatedAt,
    });
  }

  async findByUserId(userId: string): Promise<Enrollment[]> {
    const enrollments = await this.prisma.enrollment.findMany({
      where: { userId },
      include: {
        class: {
          include: {
            course: true,
          },
        },
      },
    });

    return enrollments.map(
      (enrollment) =>
        new Enrollment({
          id: enrollment.id,
          userId: enrollment.userId,
          classId: enrollment.classId,
          createdAt: enrollment.createdAt,
          updatedAt: enrollment.updatedAt,
        }),
    );
  }

  async delete(enrollment: Enrollment): Promise<void> {
    await this.prisma.enrollment.delete({
      where: { id: enrollment.id },
    });
  }
}
