import { DataBaseModule } from '@infra/database/database.module';
import { httpModule } from '@infra/http.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [DataBaseModule, httpModule],
})
export class AppModule {}
