import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PersonasNaturalesService } from './personas-naturales.service.js';
import { CreatePersonasNaturaleDto } from './dto/create-personas-naturale.dto.js';
import { UpdatePersonasNaturaleDto } from './dto/update-personas-naturale.dto.js';

@Controller('personas-naturales')
export class PersonasNaturalesController {
  constructor(private readonly personasNaturalesService: PersonasNaturalesService) {}

  @Post()
  create(@Body() createPersonasNaturaleDto: CreatePersonasNaturaleDto) {
    return this.personasNaturalesService.create(createPersonasNaturaleDto);
  }

  @Get()
  findAll() {
    return this.personasNaturalesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.personasNaturalesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePersonasNaturaleDto: UpdatePersonasNaturaleDto) {
    return this.personasNaturalesService.update(+id, updatePersonasNaturaleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.personasNaturalesService.remove(+id);
  }
}
