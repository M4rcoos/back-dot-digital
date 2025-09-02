import { CreateClass } from '@application/use-cases/class/create-class';
import { UpdateClass } from '@application/use-cases/class/update-class';
import { DeleteClass } from '@application/use-cases/class/delete-class';
import { CreateClassBody } from '@infra/http/dtos/create-class-body';
import { UpdateClassBody } from '@infra/http/dtos/update-class-body';
import { ClassViewModel } from '@infra/http/view-models/class-view-model';
import { Body, Controller, Post, Put, Delete, Param } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('classes')
@Controller('classes')
export class ClassController {
  constructor(
    private createClass: CreateClass,
    private updateClass: UpdateClass,
    private deleteClass: DeleteClass,
  ) {}

  @ApiOperation({ summary: 'Criar uma nova turma' })
  @ApiResponse({ status: 201, description: 'Turma criada com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Curso não encontrado' })
  @Post()
  async create(@Body() body: CreateClassBody) {
    const { class: classEntity } = await this.createClass.execute(body);
    return { class: ClassViewModel.toHTTP(classEntity) };
  }

  @ApiOperation({ summary: 'Atualizar uma turma existente' })
  @ApiParam({ name: 'id', description: 'ID da turma' })
  @ApiResponse({ status: 200, description: 'Turma atualizada com sucesso' })
  @ApiResponse({ status: 404, description: 'Turma não encontrada' })
  @ApiBody({
    description: 'Dados para atualização da class',
    type: UpdateClassBody,
  })
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: UpdateClassBody) {
    const { class: classEntity } = await this.updateClass.execute({
      classId: id,
      ...body,
    });
    return { class: ClassViewModel.toHTTP(classEntity) };
  }

  @ApiOperation({ summary: 'Deletar uma turma' })
  @ApiParam({ name: 'classId', description: 'ID da turma' })
  @ApiParam({ name: 'courseId', description: 'ID do curso' })
  @ApiResponse({ status: 200, description: 'Turma deletada com sucesso' })
  @ApiResponse({ status: 404, description: 'Turma não encontrada' })
  @Delete(':classId/courses/:courseId')
  async delete(
    @Param('classId') classId: string,
    @Param('courseId') courseId: string,
  ) {
    await this.deleteClass.execute({ classId, courseId });
    return { message: 'Turma deletada com sucesso' };
  }

  // @Get(':id')
  // async findById(@Param('id') id: string) {
  //   // Este endpoint será implementado posteriormente
  //   return { message: 'Endpoint não implementado' };
  // }
}
