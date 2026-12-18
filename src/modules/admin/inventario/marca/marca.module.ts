import { Module } from '@nestjs/common';
import { MarcaService } from './marca.service.js';
import { MarcaController } from './marca.controller.js';

@Module({
  controllers: [MarcaController],
  providers: [MarcaService],
})
export class MarcaModule {}
