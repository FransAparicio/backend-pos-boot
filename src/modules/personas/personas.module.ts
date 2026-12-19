import { Module } from '@nestjs/common';
import { PersonasService } from './personas.service.js';
import { PersonasController } from './personas.controller.js';
import { PersonasNaturalesModule } from './personas-naturales/personas-naturales.module.js';
import { PersonasJuridicasModule } from './personas-juridicas/personas-juridicas.module.js';

@Module({
  controllers: [PersonasController],
  providers: [PersonasService],
  imports: [PersonasNaturalesModule, PersonasJuridicasModule],
})
export class PersonasModule {}
