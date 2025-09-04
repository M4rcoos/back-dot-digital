import { BadRequestException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

export interface ThemeProps {
  name: string;
  createdAt: Date;
  updatedAt?: Date;
}

export class Theme {
  private _id: string;
  private props: ThemeProps;

  constructor(
    props: Omit<ThemeProps, 'createdAt'> & { createdAt?: Date },
    id?: string,
  ) {
    this._id = id ?? randomUUID();
    this.props = {
      ...props,
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt,
    };

    this.validateName(props.name);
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
    this.updateTimestamp();
  }

  public get createdAt(): Date {
    return this.props.createdAt;
  }

  public get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  private updateTimestamp() {
    this.props.updatedAt = new Date();
  }

  private validateName(name: string) {
    if (!name || name.trim().length < 3) {
      throw new BadRequestException(
        'O nome do tema deve ter pelo menos 3 caracteres.',
      );
    }
  }
}
