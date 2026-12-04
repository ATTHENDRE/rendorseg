import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { BuntetesService } from './buntetes.service.js';
import { CreateBunteteDto } from './dto/create-buntete.dto.js';
import { UpdateBunteteDto } from './dto/update-buntete.dto.js';

@Controller('buntetes')
export class BuntetesController {
  constructor(private readonly buntetesService: BuntetesService) {}

  @Post()
  create(@Body() createBunteteDto: CreateBunteteDto) {
    return this.buntetesService.create(createBunteteDto);
  }

  @Get()
  findAll() {
    return this.buntetesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.buntetesService.findOne(+id);
    } catch {
      throw new NotFoundException("Nincs ilyen ID-jű buntetes");
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateBunteteDto: UpdateBunteteDto) {
    try{
      return await this.buntetesService.update(+id, updateBunteteDto);
      }
      catch{
        throw new NotFoundException("Nincs ilyen ID-jű buntetes");
      }
    }
    

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      return await this.buntetesService.remove(+id);
    } catch {
      throw new NotFoundException("Nincs ilyen ID-jű buntetes");
    }
  }
}
