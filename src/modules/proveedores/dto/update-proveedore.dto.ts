import { PartialType } from '@nestjs/swagger';
import { CreateProveedoreDto } from './create-proveedore.dto.js';

export class UpdateProveedoreDto extends PartialType(CreateProveedoreDto) {}
