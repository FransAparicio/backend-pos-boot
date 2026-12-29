import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnidadMedidaService } from './unidad_medida.service.js';
import { UnidadMedidaController } from './unidad_medida.controller.js';
import { UnidadMedida } from './entities/unidad_medida.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([UnidadMedida])],
  controllers: [UnidadMedidaController],
  providers: [UnidadMedidaService],
})
export class UnidadMedidaModule {}
