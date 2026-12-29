import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasService } from './personas.service.js';
import { PersonasController } from './personas.controller.js';
import { Persona } from './entities/persona.entity.js';
import { PersonaNatural } from './entities/personas-natural.entity.js';
import { PersonaJuridica } from './entities/personas-juridica.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Persona, PersonaNatural, PersonaJuridica]),
  ],
  controllers: [PersonasController],
  providers: [PersonasService],
})
export class PersonasModule {}
