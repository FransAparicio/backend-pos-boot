import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SucursalService } from './sucursal.service.js';
import { SucursalController } from './sucursal.controller.js';
import { Sucursal } from './entities/sucursal.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Sucursal])],
  controllers: [SucursalController],
  providers: [SucursalService],
})
export class SucursalModule {}
