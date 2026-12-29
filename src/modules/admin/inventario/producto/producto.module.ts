import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductoService } from './producto.service.js';
import { ProductoController } from './producto.controller.js';
import { Producto } from './entities/producto.entity.js';
import { ProductoUnidad } from './entities/producto-unidad.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Producto, ProductoUnidad])],
  controllers: [ProductoController],
  providers: [ProductoService],
})
export class ProductoModule {}
