import { Injectable } from '@nestjs/common';
import { CourseRepository } from '@application/repositories/course/course-repository';
import { ClassRepository } from '@application/repositories/class/class-repository';
import { Class } from '@application/entities/class/class-entities';
import { CourseWithClassesDTO } from '@infra/http/dtos/find-course-with-class';

interface FindAvailableCoursesRequest {
  title?: string;
  themes?: string[];
}
interface CourseWithClasses {
  course: CourseWithClassesDTO;
  classes: Class[];
}

interface FindAvailableCoursesResponse {
  courses: CourseWithClasses[];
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

    if (title && themes?.length) {
      availableClasses =
        await this.classRepository.findAvailableClassesByTitleAndThemes(
          title,
          themes,
        );
    } else if (title) {
      availableClasses =
        await this.classRepository.findAvailableClassesByTitle(title);
    } else if (themes?.length) {
      availableClasses =
        await this.classRepository.findAvailableClassesByThemes(themes);
    } else {
      availableClasses = await this.classRepository.findAvailableClasses();
    }

    // agrupar classes por cursoId
    const courseMap = new Map<string, { course: any; classes: Class[] }>();

    for (const cls of availableClasses) {
      let course = courseMap.get(cls.courseId)?.course;

      if (!course) {
        course = await this.courseRepository.findById(cls.courseId);
        if (!course) continue;
        courseMap.set(cls.courseId, { course, classes: [] });
      }

      courseMap.get(cls.courseId).classes.push(cls);
    }

    return {
      courses: Array.from(courseMap.values()),
    };
  }
}
