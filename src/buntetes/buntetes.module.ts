import { Module } from '@nestjs/common';
import { BuntetesService } from './buntetes.service.js';
import { BuntetesController } from './buntetes.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [BuntetesController],
  providers: [BuntetesService],
})
export class BuntetesModule {}
