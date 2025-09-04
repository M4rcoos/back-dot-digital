import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { CourseRepository } from '@application/repositories/course/course-repository';
import { PrismaCourseRepository } from './prisma/repositories/prisma-course-repository';
import { ClassRepository } from '@application/repositories/class/class-repository';
import { PrismaClassRepository } from './prisma/repositories/prisma-class-repository';
import { UserRepository } from '@application/repositories/user/user-repository';
import { PrismaUserRepository } from './prisma/repositories/prisma-user-repository';
import { EnrollmentRepository } from '@application/repositories/enrollment/enrollment-repository';
import { PrismaEnrollmentRepository } from './prisma/repositories/prisma-enrollment-repository';
import { ThemeRepository } from '@application/repositories/theme/theme-repository';
import { PrismaThemeRepository } from './prisma/repositories/prisma-themes-repository';

@Module({
  providers: [
    PrismaService,
    {
      provide: CourseRepository,
      useClass: PrismaCourseRepository,
    },
    {
      provide: ClassRepository,
      useClass: PrismaClassRepository,
    },
    {
      provide: UserRepository,
      useClass: PrismaUserRepository,
    },
    {
      provide: EnrollmentRepository,
      useClass: PrismaEnrollmentRepository,
    },
    {
      provide: ThemeRepository,
      useClass: PrismaThemeRepository,
    },
  ],
  exports: [
    CourseRepository,
    ClassRepository,
    UserRepository,
    EnrollmentRepository,
    ThemeRepository,
  ],
})
export class DataBaseModule {}
