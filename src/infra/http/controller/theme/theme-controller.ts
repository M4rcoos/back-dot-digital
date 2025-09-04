import { ListTheme } from '@application/use-cases/theme/list-all-themes-use-case';
import { ThemeViewModel } from '@infra/http/view-models/theme-view-model';
import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('theme')
@Controller('themes')
export class ThemeController {
  constructor(private findAllTheme: ListTheme) {}

  @ApiOperation({ summary: 'Listar todos os themas' })
  @ApiResponse({ status: 200, description: 'Themas listados' })
  @Get()
  async findAll() {
    const themes = await this.findAllTheme.execute();
    return { themes: themes.map(ThemeViewModel.toHTTP) };
  }
}
