import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MaxLength, MinLength} from "class-validator";


export class CreateUsuarioDto {

    @ApiProperty()
    @IsString({message: "El nombre de usuario debe ser cadena de texto"})
    @MinLength(3, {message: "El nombre de usuario de tenenr como minimo 3 caracteres"})
    @MaxLength(25, {message: "El nombre de usuario debe tener como maximo 25 caracteres"})
    name: string;

    @ApiProperty()
    @IsEmail({})
    email: string;

    @ApiProperty()
    @IsString({message: "El password debe ser alfanumerico"})
    password: string;
}
