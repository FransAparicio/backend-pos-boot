import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlmacenService } from './almacen.service.js';
import { AlmacenController } from './almacen.controller.js';
import { Almacen } from './entities/almacen.entity.js';
import { AlmacenProducto } from './entities/almacen_producto.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Almacen, AlmacenProducto])],
  controllers: [AlmacenController],
  providers: [AlmacenService],
})
export class AlmacenModule {}
