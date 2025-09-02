import { PrismaService } from '../prisma.service';
import { Injectable } from '@nestjs/common';
import { Course } from '@application/entities/course/course-entities';
import { CourseRepository } from '@application/repositories/course/course-repository';

@Injectable()
export class PrismaCourseRepository implements CourseRepository {
  constructor(private prisma: PrismaService) {}

  async create(course: Course): Promise<void> {
    // Para cada tema, garantir que ele existe (upsert)
    for (const theme of course.themes) {
      await this.prisma.theme.upsert({
        where: { id: theme.id },
        update: {}, // nada para atualizar
        create: {
          name: theme.name,
        },
      });
    }

    // Agora pode criar o curso e associar os temas
    await this.prisma.course.create({
      data: {
        id: course.id,
        title: course.title,
        description: course.description,
        themes: {
          create: course.themes.map((theme) => ({
            theme: { connect: { name: theme.name } },
          })),
        },
        imageUrl: course.imageUrl,
        createdAt: course.createdAt,
        updatedAt: course.updatedAt,
      },
    });
  }

  async findById(courseId: string): Promise<Course | null> {
    const courseRaw = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        themes: {
          include: {
            theme: true,
          },
        },
      },
    });

    if (!courseRaw) return null;

    const themes = courseRaw.themes.map((courseTheme) => ({
      id: courseTheme.theme.id,
      name: courseTheme.theme.name,
    }));

    return new Course(
      {
        title: courseRaw.title,
        description: courseRaw.description,
        themes,
        imageUrl: courseRaw.imageUrl,
        createdAt: courseRaw.createdAt,
        updatedAt: courseRaw.updatedAt,
      },
      courseRaw.id,
    );
  }

  async update(course: Course): Promise<void> {
    await this.prisma.course.update({
      where: { id: course.id },
      data: {
        title: course.title,
        description: course.description,
        imageUrl: course.imageUrl,
        updatedAt: new Date(),
      },
    });
  }

  async delete(course: Course): Promise<void> {
    const classes = await this.prisma.class.findMany({
      where: { courseId: course.id },
      select: { id: true },
    });

    const classIds = classes.map((c) => c.id);

    await this.prisma.enrollment.deleteMany({
      where: { classId: { in: classIds } },
    });

    await this.prisma.class.deleteMany({
      where: { id: { in: classIds } },
    });

    await this.prisma.course.delete({
      where: { id: course.id },
    });
  }
}
