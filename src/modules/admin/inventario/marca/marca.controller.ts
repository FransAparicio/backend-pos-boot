import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { MarcaService } from './marca.service.js';
import { CreateMarcaDto } from './dto/create-marca.dto.js';
import { UpdateMarcaDto } from './dto/update-marca.dto.js';

const parseIdPipe = new ParseIntPipe({
  exceptionFactory: () =>
    new BadRequestException('El id debe ser un número entero válido'),
});

@ApiTags('Marcas')
@Controller('marca')
export class MarcaController {
  constructor(private readonly marcaService: MarcaService) {}

  @Post()
  create(@Body() createMarcaDto: CreateMarcaDto) {
    return this.marcaService.create(createMarcaDto);
  }

  @Get()
  findAll() {
    return this.marcaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', parseIdPipe) id: number) {
    return this.marcaService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', parseIdPipe) id: number,
    @Body() updateMarcaDto: UpdateMarcaDto,
  ) {
    return this.marcaService.update(id, updateMarcaDto);
  }

  @Delete(':id')
  remove(@Param('id', parseIdPipe) id: number) {
    return this.marcaService.remove(id);
  }
}
