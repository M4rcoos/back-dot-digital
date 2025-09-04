import { Injectable } from '@nestjs/common';
import { ThemeRepository } from '@application/repositories/theme/theme-repository';

export interface ListThemeResponse {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class ListTheme {
  constructor(private themeRepository: ThemeRepository) {}

  async execute(): Promise<ListThemeResponse[]> {
    const themes = await this.themeRepository.findAll();
    console.log('🚀 ~ ListTheme ~ execute ~ themes:', themes);

    return themes.map((t) => ({
      id: t.id,
      name: t.name,
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
    }));
  }
}
