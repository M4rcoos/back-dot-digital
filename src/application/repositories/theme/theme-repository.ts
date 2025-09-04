import { Theme } from '@application/entities/theme/theme-entities';

export abstract class ThemeRepository {
  abstract create(theme: Theme): Promise<void>;
  abstract findById(themeId: string): Promise<Theme | null>;
  abstract delete(themeId: Theme): Promise<void>;
  abstract findAll(): Promise<Theme[]>;
}
