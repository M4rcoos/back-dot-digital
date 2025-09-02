import { PartialType } from '@nestjs/swagger';
import { CreateCourseDto } from './create-course-body';

export class UpdateCourseBody extends PartialType(CreateCourseDto) {}
