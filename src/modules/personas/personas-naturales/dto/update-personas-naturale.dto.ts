import { PartialType } from '@nestjs/swagger';
import { CreatePersonasNaturaleDto } from './create-personas-naturale.dto.js';

export class UpdatePersonasNaturaleDto extends PartialType(CreatePersonasNaturaleDto) {}
