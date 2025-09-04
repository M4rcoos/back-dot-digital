import { BadRequestException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
//faltou colocar a prop class aqui, pela falta de tempo eu listo classes com cursos relacionados que estão
export interface CourseProps {
  title: string;
  description: string;
  themes: string[];
  imageUrl: string;
  createdAt: Date;
  updatedAt?: Date;
}

export class Course {
  private _id: string;
  private props: CourseProps;

  constructor(
    props: Omit<CourseProps, 'createdAt'> & { createdAt?: Date },
    id?: string,
  ) {
    this._id = id ?? randomUUID();
    this.props = {
      ...props,
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt,
    };

    this.validateTitle(props.title);
    this.validateThemes(props.themes);
  }

  public get id(): string {
    return this._id;
  }

  public get title(): string {
    return this.props.title;
  }

  public set title(title: string) {
    this.validateTitle(title);
    this.props.title = title;
    this.updateTimestamp();
  }

  public get description(): string {
    return this.props.description;
  }

  public set description(description: string) {
    this.props.description = description;
    this.updateTimestamp();
  }

  public get themes(): string[] {
    return this.props.themes;
  }

  public set themes(themes: string[]) {
    this.validateThemes(themes);
    this.props.themes = themes;
    this.updateTimestamp();
  }

  public get imageUrl(): string {
    return this.props.imageUrl;
  }

  public set imageUrl(url: string) {
    this.props.imageUrl = url;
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

  private validateTitle(title: string) {
    if (!title || title.length < 3) {
      throw new BadRequestException(
        'O título do curso deve ter pelo menos 3 caracteres.',
      );
    }
  }

  private validateThemes(themes: CourseProps['themes']) {
    if (!themes || themes.length === 0) {
      throw new BadRequestException('O curso deve ter pelo menos um tema.');
    }
  }
}
