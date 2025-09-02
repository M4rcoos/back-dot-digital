import { ConflictException, Injectable } from '@nestjs/common';
import { User } from '@application/entities/user/user-entities';
import { UserRepository } from '@application/repositories/user/user-repository';

interface CreateUserRequest {
  name: string;
  email: string;
}

interface CreateUserResponse {
  user: User;
}

@Injectable()
export class CreateUser {
  constructor(private userRepository: UserRepository) {}

  async execute(request: CreateUserRequest): Promise<CreateUserResponse> {
    const { name, email } = request;

    // Verificar se já existe um usuário com o mesmo email
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('Já existe um usuário com esse email!');
    }

    const user = new User({
      name,
      email,
    });

    await this.userRepository.create(user);

    return { user };
  }
}
