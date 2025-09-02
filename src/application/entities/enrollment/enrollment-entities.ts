import { randomUUID } from 'node:crypto';

interface Course {
  id: string;
  title: string;
  // ... outros campos do curso se necessário
}

interface Class {
  id: string;
  name: string;
  status: string;
  course?: Course; // relacionado via include
}

export interface EnrollmentProps {
  userId: string;
  classId: string;
  class?: Class;
  createdAt: Date;
  updatedAt?: Date;
}

export class Enrollment {
  private _id: string;
  private props: EnrollmentProps;

  constructor(
    props: Omit<EnrollmentProps, 'createdAt'> & {
      createdAt?: Date;
      id?: string;
    },
  ) {
    this._id = props.id ?? randomUUID();
    this.props = {
      ...props,
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt,
    };
  }

  public get id(): string {
    return this._id;
  }

  public get userId(): string {
    return this.props.userId;
  }

  public get classId(): string {
    return this.props.classId;
  }

  public get createdAt(): Date {
    return this.props.createdAt;
  }

  public get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  public get class(): Class | undefined {
    return this.props.class;
  }
}
