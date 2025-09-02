import { Injectable } from '@nestjs/common';
import { Course } from '@application/entities/course/course-entities';
import { CourseRepository } from '@application/repositories/course/course-repository';
import { ClassRepository } from '@application/repositories/class/class-repository';
import { Class } from '@application/entities/class/class-entities';

interface FindAvailableCoursesRequest {
  title?: string;
  themes?: string[];
}

interface FindAvailableCoursesResponse {
  courses: Course[];
}

@Injectable()
export class FindAvailableCourses {
  constructor(
    private courseRepository: CourseRepository,
    private classRepository: ClassRepository,
  ) {}

  async execute(
    request: FindAvailableCoursesRequest,
  ): Promise<FindAvailableCoursesResponse> {
    const { title, themes } = request;

    let availableClasses: Class[];

    //filtro de busca cursos disponivel
    if (title) {
      availableClasses =
        await this.classRepository.findAvailableClassesByTitle(title);
    } else if (themes && themes.length > 0) {
      availableClasses =
        await this.classRepository.findAvailableClassesByThemes(themes);
    } else {
      console.log('caiu aqui');
      availableClasses = await this.classRepository.findAvailableClasses();
    }

    const courseIds = [
      ...new Set(availableClasses.map((course) => course.courseId)),
    ];
    const courses: Course[] = [];

    for (const courseId of courseIds) {
      const course = await this.courseRepository.findById(courseId);
      if (course) {
        courses.push(course);
      }
    }

    return { courses };
  }
}
