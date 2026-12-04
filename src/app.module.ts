import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { BuntetesModule } from './buntetes/buntetes.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), BuntetesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
