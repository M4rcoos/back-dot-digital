import { Theme } from '@application/entities/theme/theme-entities';

export class ThemeViewModel {
  static toHTTP(theme: Theme) {
    return {
      id: theme.id,
      name: theme.name,
    };
  }
}
