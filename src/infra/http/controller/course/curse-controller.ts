import { CreateCourse } from '@application/use-cases/course/create-course';
import { UpdateCourse } from '@application/use-cases/course/update-course';
import { DeleteCourse } from '@application/use-cases/course/delete-course';
import { FindCourseById } from '@application/use-cases/course/find-course-by-id';
import { FindAvailableCourses } from '@application/use-cases/course/find-available-courses';
import { CourseViewModel } from '@infra/http/view-models/course-view-model';
import {
  Body,
  Controller,
  Post,
  Put,
  Delete,
  Param,
  Get,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { UpdateCourseBody } from '@infra/http/dtos/update-course';
import { CreateCourseDto } from '@infra/http/dtos/create-course-body';
import { Theme } from '@application/entities/course/course-entities';

@ApiTags('courses')
@Controller('courses')
export class CourseController {
  constructor(
    private createCourse: CreateCourse,
    private updateCourse: UpdateCourse,
    private deleteCourse: DeleteCourse,
    private findCourseById: FindCourseById,
    private findAvailableCourses: FindAvailableCourses,
  ) {}

  @ApiOperation({ summary: 'Criar um novo curso' })
  @ApiResponse({ status: 201, description: 'Curso criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @Post()
  async create(@Body() body: CreateCourseDto) {
    const themes: Theme[] = body.themes.map((themeName) => ({
      id: themeName.toLowerCase(), // Exemplo: se id é a string lowercase do enum
      name: themeName,
    }));
    const { course } = await this.createCourse.execute({
      ...body,
      themes,
    });
    return { course: CourseViewModel.toHTTP(course) };
  }

  @ApiOperation({ summary: 'Atualizar um curso existente' })
  @ApiParam({ name: 'id', description: 'ID do curso' })
  @ApiResponse({ status: 200, description: 'Curso atualizado com sucesso' })
  @ApiResponse({ status: 404, description: 'Curso não encontrado' })
  @ApiBody({
    description: 'Dados para atualização do curso',
    type: UpdateCourseBody,
  })
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    const { course } = await this.updateCourse.execute({ id, ...body });
    return { course: CourseViewModel.toHTTP(course) };
  }

  @ApiOperation({ summary: 'Deletar um curso' })
  @ApiParam({ name: 'id', description: 'ID do curso' })
  @ApiResponse({ status: 200, description: 'Curso deletado com sucesso' })
  @ApiResponse({ status: 404, description: 'Curso não encontrado' })
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.deleteCourse.execute({ courseId: id });
    return { message: 'Curso deletado com sucesso' };
  }

  @ApiOperation({ summary: 'Buscar curso por ID' })
  @ApiParam({ name: 'id', description: 'ID do curso' })
  @ApiResponse({ status: 200, description: 'Curso encontrado' })
  @ApiResponse({ status: 404, description: 'Curso não encontrado' })
  @Get(':id')
  async findById(@Param('id') id: string) {
    const { course } = await this.findCourseById.execute({ courseId: id });
    return { course: CourseViewModel.toHTTP(course) };
  }

  @ApiOperation({ summary: 'Buscar cursos com turmas disponíveis' })
  @ApiQuery({
    name: 'title',
    required: false,
    description: 'Filtrar por título',
  })
  @ApiQuery({
    name: 'themes',
    required: false,
    description: 'Filtrar por temas',
    isArray: true,
  })
  @ApiResponse({ status: 200, description: 'Lista de cursos disponíveis' })
  @Get()
  async findAvailable(
    @Query('title') title?: string,
    @Query('themes') themes?: string[],
  ) {
    const { courses } = await this.findAvailableCourses.execute({
      title,
      themes,
    });
    return { courses: courses.map(CourseViewModel.toHTTP) };
  }
}
