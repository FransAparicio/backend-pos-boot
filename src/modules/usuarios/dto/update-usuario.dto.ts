import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateUsuarioDto {
  @ApiPropertyOptional({
    description: 'Nuevo correo electrónico del usuario',
    example: 'usuario@correo.com',
    maxLength: 150,
  })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail({}, { message: 'Ingrese un correo electrónico válido' })
  @MaxLength(150, {
    message: 'El correo electrónico debe tener como máximo 150 caracteres',
  })
  email?: string;

  @ApiPropertyOptional({
    description: 'Nueva contraseña en texto plano que se almacenará cifrada',
    example: 'NuevoPassword123',
    minLength: 8,
    maxLength: 72,
  })
  @IsOptional()
  @IsString({ message: 'El password debe ser una cadena de texto' })
  @MinLength(8, { message: 'El password debe tener como mínimo 8 caracteres' })
  @MaxLength(72, {
    message: 'El password debe tener como máximo 72 caracteres',
  })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: 'El password debe contener al menos una letra y un número',
  })
  password?: string;

  @ApiPropertyOptional({
    description: 'Indica si el usuario está activo',
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'El estado debe ser true o false' })
  estado?: boolean;
}
