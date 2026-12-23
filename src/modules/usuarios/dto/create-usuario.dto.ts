import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MaxLength, MinLength} from "class-validator";


export class CreateUsuarioDto {

    @ApiProperty()
    @IsString({message: "El nombre de usuario debe ser cadena de texto"})
    @MinLength(3, {message: "El nombre de usuario de tenenr como minimo 3 caracteres"})
    @MaxLength(25, {message: "El nombre de usuario debe tener como maximo 25 caracteres"})
    name: string;

    @ApiProperty()
    @IsEmail({}, {message: "Ingrese un correo electronico válido"})
    email: string;

    @ApiProperty()
    @IsString({message: "El password debe ser alfanumerico"})
    @MinLength(5, {message: "El password debe tener como minimo 5 caracteres"})
    password: string;
}
