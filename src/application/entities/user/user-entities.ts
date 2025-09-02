import { BadRequestException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

export interface UserProps {
  name: string;
  email: string;
  createdAt: Date;
  updatedAt?: Date;
}

export class User {
  private _id: string;
  private props: UserProps;

  constructor(
    props: Omit<UserProps, 'createdAt'> & { createdAt?: Date; id?: string },
  ) {
    this._id = props.id ?? randomUUID();
    this.props = {
      ...props,
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt,
    };

    this.validateName(props.name);
    this.validateEmail(props.email);
  }

  private validateName(name: string): void {
    if (name.trim().length < 3) {
      throw new BadRequestException('Nome precisa ter no minimo 3 caracteres');
    }

    if (name.trim().length > 100) {
      throw new BadRequestException('Nome pode ter no maximo 100');
    }
  }

  private validateEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new BadRequestException('formato de email inválido');
    }
  }

  public get id(): string {
    return this._id;
  }

  public get name(): string {
    return this.props.name;
  }

  public set name(name: string) {
    this.validateName(name);
    this.props.name = name;
    this.touch();
  }

  public get email(): string {
    return this.props.email;
  }

  public set email(email: string) {
    this.validateEmail(email);
    this.props.email = email;
    this.touch();
  }

  public get createdAt(): Date {
    return this.props.createdAt;
  }

  public get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }
}
