export interface ClassDTO {
  id: string;
  title: string;
  description: string;
  vacancies: number;
  status: 'DISPONIVEL' | 'ENCERRADO';
  startDate: Date;
  endDate: Date;
}

export interface CourseWithClassesDTO {
  id: string;
  title: string;
  description: string;
  themes: {
    id: string;
    name: string;
  }[];
  imageUrl: string;
  createdAt: Date;
  updatedAt?: Date;
  classes: ClassDTO[];
}
