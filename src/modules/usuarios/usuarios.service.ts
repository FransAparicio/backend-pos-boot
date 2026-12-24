import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsuariosService {

  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>
  ){}

  async create(createUsuarioDto: CreateUsuarioDto) {
    
    const verificarCorreo = await this.usuarioRepository.findOne({
      where: {
        email: createUsuarioDto.email
      }
    });

    if (verificarCorreo) {
      throw new ConflictException('El correo electrónico ya está registrado');
    }

    // Registrar usuario
    const nuevoUsuario = this.usuarioRepository.create(createUsuarioDto);

    return await this.usuarioRepository.save(nuevoUsuario);
  }

  findAll() {
    return this.usuarioRepository.find(); // selecciona todos los usuarios
  }

  findOne(id: string) {
    return `This action returns a #${id} usuario`;
  }

  update(id: string, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  remove(id: string) {
    return `This action removes a #${id} usuario`;
  }
}
