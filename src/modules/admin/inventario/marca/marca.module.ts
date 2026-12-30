import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MarcaService } from './marca.service.js';
import { MarcaController } from './marca.controller.js';
import { Marca } from './entities/marca.entity.js';
import { Producto } from '../producto/entities/producto.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Marca, Producto])],
  controllers: [MarcaController],
  providers: [MarcaService],
})
export class MarcaModule {}
