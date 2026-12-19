import { Module } from '@nestjs/common';
import { PersonasJuridicasService } from './personas-juridicas.service.js';
import { PersonasJuridicasController } from './personas-juridicas.controller.js';

@Module({
  controllers: [PersonasJuridicasController],
  providers: [PersonasJuridicasService],
})
export class PersonasJuridicasModule {}
