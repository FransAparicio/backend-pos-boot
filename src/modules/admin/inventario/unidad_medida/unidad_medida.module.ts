import { Module } from '@nestjs/common';
import { UnidadMedidaService } from './unidad_medida.service.js';
import { UnidadMedidaController } from './unidad_medida.controller.js';

@Module({
  controllers: [UnidadMedidaController],
  providers: [UnidadMedidaService],
})
export class UnidadMedidaModule {}
