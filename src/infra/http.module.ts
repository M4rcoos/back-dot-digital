import { Module } from '@nestjs/common';
import { CourseController } from './http/controller/course/curse-controller';
import { ClassController } from './http/controller/class/class-controller';
import { UserController } from './http/controller/user/user-controller';
import { EnrollmentController } from './http/controller/enrollment/enrollment-controller';
import { DataBaseModule } from './database/database.module';

// Casos de uso de cursos
import { CreateCourse } from '@application/use-cases/course/create-course';
import { UpdateCourse } from '@application/use-cases/course/update-course';
import { DeleteCourse } from '@application/use-cases/course/delete-course';
import { FindCourseById } from '@application/use-cases/course/find-course-by-id';
import { FindAvailableCourses } from '@application/use-cases/course/find-available-courses';

// Casos de uso de turmas
import { CreateClass } from '@application/use-cases/class/create-class';
import { UpdateClass } from '@application/use-cases/class/update-class';
import { DeleteClass } from '@application/use-cases/class/delete-class';

// Casos de uso de usuários
import { CreateUser } from '@application/use-cases/user/create-user';
import { DeleteUser } from '@application/use-cases/user/delete-user';
import { ListAllUsers } from '@application/use-cases/user/list-all-users';

// Casos de uso de matrículas
import { EnrollUser } from '@application/use-cases/enrollment/enroll-user';
import { ListUserEnrollments } from '@application/use-cases/enrollment/list-user-enrollments';

//Casos de uso de themas
import { ListTheme } from '@application/use-cases/theme/list-all-themes-use-case';
import { ThemeController } from './http/controller/theme/theme-controller';
@Module({
  imports: [DataBaseModule],
  controllers: [
    CourseController,
    ClassController,
    UserController,
    EnrollmentController,
    ThemeController,
  ],
  providers: [
    // Casos de uso de cursos
    CreateCourse,
    UpdateCourse,
    DeleteCourse,
    FindCourseById,
    FindAvailableCourses,

    // Casos de uso de turmas
    CreateClass,
    UpdateClass,
    DeleteClass,

    // Casos de uso de usuários
    CreateUser,
    DeleteUser,
    ListAllUsers,

    // Casos de uso de matrículas
    EnrollUser,
    ListUserEnrollments,

    //Casos de uso theme
    ListTheme,
  ],
})
export class httpModule {}
