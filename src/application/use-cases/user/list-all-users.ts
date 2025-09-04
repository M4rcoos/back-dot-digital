import { Injectable } from '@nestjs/common';
import { UserRepository } from '@application/repositories/user/user-repository';
import { User } from '@application/entities/user/user-entities';

@Injectable()
export class ListAllUsers {
  constructor(private userRepository: UserRepository) {}

  async execute(): Promise<{ users: User[] }> {
    const users = await this.userRepository.findAll();

    return { users };
  }
}
