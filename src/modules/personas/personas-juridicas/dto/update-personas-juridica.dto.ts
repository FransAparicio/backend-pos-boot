import { PartialType } from '@nestjs/swagger';
import { CreatePersonasJuridicaDto } from './create-personas-juridica.dto.js';

export class UpdatePersonasJuridicaDto extends PartialType(CreatePersonasJuridicaDto) {}
