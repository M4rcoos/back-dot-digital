import { PrismaService } from '../prisma.service';
import { BadRequestException, Injectable } from '@nestjs/common';
import { Class } from '@application/entities/class/class-entities';
import { ClassRepository } from '@application/repositories/class/class-repository';
import { PrismaClassMapper } from '@infra/database/prisma/mapper/prisma-class-mapper';

@Injectable()
export class PrismaClassRepository implements ClassRepository {
  constructor(private prisma: PrismaService) {}

  async create(classEntity: Class): Promise<void> {
    const raw = PrismaClassMapper.toPrisma(classEntity);
    await this.prisma.class.create({
      data: raw,
    });
  }

  async update(classEntity: Class): Promise<void> {
    const raw = PrismaClassMapper.toPrisma(classEntity);
    await this.prisma.class.update({
      where: { id: classEntity.id },
      data: raw,
    });
  }

  async findById(classId: string): Promise<Class | null> {
    const classData = await this.prisma.class.findUnique({
      where: { id: classId },
    });

    if (!classData) {
      return null;
    }

    return new Class(PrismaClassMapper.toDomain(classData));
  }

  async delete(classEntity: Class): Promise<void> {
    await this.prisma.class.delete({
      where: { id: classEntity.id },
    });
  }
  async findByIdAndCourseId(
    classId: string,
    courseId: string,
  ): Promise<Class | null> {
    const classData = await this.prisma.class.findFirst({
      where: {
        id: classId,
        courseId,
      },
    });

    return classData ? PrismaClassMapper.toDomain(classData) : null;
  }

  async findAvailableClasses(): Promise<Class[]> {
    const classes = await this.prisma.class.findMany({
      where: { status: 'DISPONIVEL' },
    });

    return classes.map(PrismaClassMapper.toDomain);
  }

  async findAvailableClassById(classId: string): Promise<Class> {
    const classData = await this.prisma.class.findFirst({
      where: { id: classId },
    });
    //tirar a responsabilidade  do repositorie
    if (classData.status === 'ENCERRADO') {
      throw new BadRequestException('Turma está encerrada');
    }

    return PrismaClassMapper.toDomain(classData);
  }

  async findAvailableClassesByTitle(title: string): Promise<Class[]> {
    const classes = await this.prisma.class.findMany({
      where: {
        status: 'DISPONIVEL',
        course: {
          title: {
            contains: title,
          },
        },
      },
    });

    return classes.map(PrismaClassMapper.toDomain);
  }

  async findAvailableClassesByThemes(themes: string[]): Promise<Class[]> {
    const classes = await this.prisma.class.findMany({
      where: {
        status: 'DISPONIVEL',
        course: {
          themes: {
            some: {
              theme: {
                name: {
                  in: themes,
                },
              },
            },
          },
        },
      },
      include: {
        course: {
          include: {
            themes: {
              include: {
                theme: true, // traz os nomes dos temas
              },
            },
          },
        },
      },
    });

    return classes.map(PrismaClassMapper.toDomain);
  }
}
