import { Injectable, NotAcceptableException } from '@nestjs/common';
import { UserRepository } from '@application/repositories/user/user-repository';

interface DeleteUserRequest {
  userId: string;
}

@Injectable()
export class DeleteUser {
  constructor(private userRepository: UserRepository) {}

  async execute(request: DeleteUserRequest): Promise<void> {
    const { userId } = request;

    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotAcceptableException('Usuário não encontrado');
    }

    await this.userRepository.delete(user);
  }
}
