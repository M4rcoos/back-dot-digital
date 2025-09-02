import { BadRequestException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

export enum Status {
  DISPONIVEL = 'DISPONIVEL',
  ENCERRADO = 'ENCERRADO',
}

export interface ClassProps {
  title: string;
  description: string;
  vacancies: number;
  status: Status;
  startDate: Date;
  endDate: Date;
  courseId: string;
  createdAt: Date;
  updatedAt?: Date;
}

export class Class {
  private _id: string;
  private props: ClassProps;

  constructor(
    props: Omit<ClassProps, 'createdAt'> & { createdAt?: Date; id?: string },
  ) {
    this._id = props.id ?? randomUUID();
    this.props = {
      ...props,
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt,
    };

    this.validateTitle(props.title);
    this.validateDescription(props.description);
    this.validateVacancies(props.vacancies);
    this.validateDates(props.startDate, props.endDate);
  }

  private validateTitle(title: string): void {
    if (title.trim().length < 3) {
      throw new BadRequestException('Titulo deve ter pelo menos 3 caracteres');
    }

    if (title.trim().length > 100) {
      throw new BadRequestException('Titulo deve ter no Maximo 100 caracteres');
    }
  }

  private validateDescription(description: string): void {
    if (description.trim().length < 10) {
      throw new BadRequestException(
        'Descrição deve ter no minimo 10 caracters',
      );
    }

    if (description.trim().length > 500) {
      throw new BadRequestException(
        'Descrição deve ter no maximo 500 caracteres',
      );
    }
  }

  private validateVacancies(vacancies: number): void {
    if (vacancies <= 0) {
      throw new BadRequestException('As Vagas devem ser maiores que 0');
    }
  }

  private validateDates(startDate: Date, endDate: Date): void {
    if (startDate > endDate) {
      throw new BadRequestException(
        'A data de início precisa ser antes da data de término.',
      );
    }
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
    this.touch(); //método interno usado para atualizar o updatedAt
  }

  public get description(): string {
    return this.props.description;
  }

  public set description(description: string) {
    this.validateDescription(description);
    this.props.description = description;
    this.touch(); //método interno usado para atualizar o updatedAt
  }

  public get vacancies(): number {
    return this.props.vacancies;
  }

  public set vacancies(vacancies: number) {
    this.validateVacancies(vacancies);
    this.props.vacancies = vacancies;
    this.touch(); //método interno usado para atualizar o updatedAt
  }

  public get status(): Status {
    return this.props.status;
  }

  public set status(status: Status) {
    this.props.status = status;
    this.touch(); //método interno usado para atualizar o updatedAt
  }

  public get startDate(): Date {
    return this.props.startDate;
  }

  public set startDate(startDate: Date) {
    this.validateDates(startDate, this.props.endDate);
    this.props.startDate = startDate;
    this.touch(); //método interno usado para atualizar o updatedAt
  }

  public get endDate(): Date {
    return this.props.endDate;
  }

  public set endDate(endDate: Date) {
    this.validateDates(this.props.startDate, endDate);
    this.props.endDate = endDate;
    this.touch(); //método interno usado para atualizar o updatedAt
  }

  public get courseId(): string {
    return this.props.courseId;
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

  public checkAvailable(now: Date = new Date()): void {
    if (this.status !== Status.DISPONIVEL) {
      throw new BadRequestException('Classe não está disponível');
    }

    if (now < this.startDate || now > this.endDate) {
      throw new BadRequestException(
        'Turma não está dentro do período de inscrição',
      );
    }
  }
}
