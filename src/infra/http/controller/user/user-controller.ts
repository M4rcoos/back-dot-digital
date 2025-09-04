import { CreateUser } from '@application/use-cases/user/create-user';
import { DeleteUser } from '@application/use-cases/user/delete-user';
import { ListAllUsers } from '@application/use-cases/user/list-all-users';
import { CreateUserBody } from '@infra/http/dtos/create-user-body';
import { UserViewModel } from '@infra/http/view-models/user-view-model';
import { Body, Controller, Post, Delete, Param, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(
    private createUser: CreateUser,
    private deleteUser: DeleteUser,
    private listAllUsers: ListAllUsers,
  ) {}

  @ApiOperation({ summary: 'Listar todos os usuários' })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuários retornada com sucesso',
  })
  @Get()
  async findAll() {
    const { users } = await this.listAllUsers.execute();
    return { users: users.map(UserViewModel.toHTTP) };
  }

  @ApiOperation({ summary: 'Criar um novo usuário' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 409, description: 'Email já cadastrado' })
  @Post()
  async create(@Body() body: CreateUserBody) {
    const { user } = await this.createUser.execute(body);
    return { user: UserViewModel.toHTTP(user) };
  }

  @ApiOperation({ summary: 'Deletar um usuário' })
  @ApiParam({ name: 'id', description: 'ID do usuário' })
  @ApiResponse({ status: 200, description: 'Usuário deletado com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.deleteUser.execute({ userId: id });
    return { message: 'Usuário deletado com sucesso' };
  }
}
