import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateMarcaDto {
  @ApiPropertyOptional({
    description: 'Nuevo nombre único de la marca',
    example: 'Coca-Cola',
    maxLength: 100,
  })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100, {
    message: 'El nombre debe tener como máximo 100 caracteres',
  })
  nombre?: string;

  @ApiPropertyOptional({
    description: 'Nueva descripción de la marca',
    example: 'Bebidas y refrescos',
    maxLength: 500,
  })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'La descripción debe ser una cadena de texto' })
  @MaxLength(500, {
    message: 'La descripción debe tener como máximo 500 caracteres',
  })
  descripcion?: string;

  @ApiPropertyOptional({
    description: 'Indica si la marca está activa',
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'El estado debe ser true o false' })
  estado?: boolean;
}
