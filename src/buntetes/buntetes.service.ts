import { Injectable } from '@nestjs/common';
import { CreateBunteteDto } from './dto/create-buntete.dto.js';
import { UpdateBunteteDto } from './dto/update-buntete.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class BuntetesService {

  constructor(private readonly db: PrismaService) {}



  create(createBunteteDto: CreateBunteteDto) {
    return this.db.speedingTicket.create({
      data: createBunteteDto
    });
  }

  findAll() {
    return this.db.speedingTicket.findMany();
  }

  findOne(id: number) {
    return this.db.speedingTicket.findUniqueOrThrow({
      where: { id }
    });
  }

  update(id: number, updateBunteteDto: UpdateBunteteDto) {
    return this.db.speedingTicket.update({
      where: { id },
      data: updateBunteteDto
    });
  }

  remove(id: number) {
    return this.db.speedingTicket.delete({
      where: { id }
    });
  }
}
