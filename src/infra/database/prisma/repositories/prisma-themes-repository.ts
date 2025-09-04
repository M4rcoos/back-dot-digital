import { PrismaService } from '../prisma.service';
import { Injectable } from '@nestjs/common';
import { Theme } from '@application/entities/theme/theme-entities';
import { ThemeRepository } from '@application/repositories/theme/theme-repository';

@Injectable()
export class PrismaThemeRepository implements ThemeRepository {
  constructor(private prisma: PrismaService) {}

  async create(user: Theme): Promise<void> {
    await this.prisma.theme.create({
      data: {
        id: user.id,
        name: user.name,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  }

  async findById(themeId: string): Promise<Theme | null> {
    const theme = await this.prisma.theme.findUnique({
      where: { id: themeId },
    });

    if (!theme) {
      return null;
    }

    return new Theme(
      {
        name: theme.name,
        createdAt: theme.createdAt,
        updatedAt: theme.updatedAt,
      },
      theme.id,
    );
  }

  async findAll(): Promise<Theme[]> {
    const themes = await this.prisma.theme.findMany();

    return themes.map(
      (t) =>
        new Theme(
          {
            name: t.name,
            createdAt: t.createdAt,
            updatedAt: t.updatedAt,
          },
          t.id,
        ),
    );
  }

  async delete(user: Theme): Promise<void> {
    await this.prisma.theme.delete({
      where: { id: user.id },
    });
  }
}
