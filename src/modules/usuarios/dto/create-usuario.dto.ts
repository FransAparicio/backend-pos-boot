import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUsuarioDto {
  @ApiProperty({
    format: 'uuid',
    description:
      'ID de la persona natural (personas_naturales.persona_id) a la que se asignará el usuario',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @IsUUID('4', {
    message: 'El personaId debe ser un UUID v4 válido',
  })
  personaId: string;

  @ApiProperty({
    description: 'Correo electrónico único del usuario',
    example: 'usuario@correo.com',
    maxLength: 150,
  })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail({}, { message: 'Ingrese un correo electrónico válido' })
  @MaxLength(150, {
    message: 'El correo electrónico debe tener como máximo 150 caracteres',
  })
  email: string;

  @ApiProperty({
    description:
      'Contraseña en texto plano que se almacenará cifrada con scrypt',
    example: 'Password123',
    minLength: 8,
    maxLength: 72,
  })
  @IsString({ message: 'El password debe ser una cadena de texto' })
  @MinLength(8, { message: 'El password debe tener como mínimo 8 caracteres' })
  @MaxLength(72, {
    message: 'El password debe tener como máximo 72 caracteres',
  })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: 'El password debe contener al menos una letra y un número',
  })
  password: string;
}
