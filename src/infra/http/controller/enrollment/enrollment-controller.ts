import { EnrollUser } from '@application/use-cases/enrollment/enroll-user';
import { ListUserEnrollments } from '@application/use-cases/enrollment/list-user-enrollments';
import { EnrollUserBody } from '@infra/http/dtos/enroll-user-body';
import { EnrollmentViewModel } from '@infra/http/view-models/enrollment-view-model';
import { EnrollmentWithCourseInfoViewModel } from '@infra/http/view-models/enrrolment-with-course-view-model';
import { Body, Controller, Post, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('enrollments')
@Controller('enrollments')
export class EnrollmentController {
  constructor(
    private enrollUser: EnrollUser,
    private listUserEnrollments: ListUserEnrollments,
  ) {}

  @ApiOperation({ summary: 'Matricular um usuário em uma turma' })
  @ApiResponse({ status: 201, description: 'Matrícula realizada com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Usuário ou turma não encontrados' })
  @ApiResponse({
    status: 409,
    description: 'Usuário já matriculado em uma turma deste curso',
  })
  @Post()
  async create(@Body() body: EnrollUserBody) {
    const { enrollment } = await this.enrollUser.execute(body);
    return { enrollment: EnrollmentViewModel.toHTTP(enrollment) };
  }

  @ApiOperation({ summary: 'Listar matrículas de um usuário' })
  @ApiParam({ name: 'userId', description: 'ID do usuário' })
  @ApiResponse({ status: 200, description: 'Lista de matrículas do usuário' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @Get('user/:userId')
  async listByUser(@Param('userId') userId: string) {
    const { enrollments } = await this.listUserEnrollments.execute({ userId });

    return {
      enrollments: enrollments.map(EnrollmentWithCourseInfoViewModel.toHTTP),
    };
  }
}
