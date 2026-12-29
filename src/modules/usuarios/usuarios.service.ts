import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { PersonaNatural } from '../personas/entities/personas-natural.entity.js';
import { hashPassword } from './utils/password.util.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(PersonaNatural)
    private readonly personaNaturalRepository: Repository<PersonaNatural>,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    const { personaId, email, password } = createUsuarioDto;

    // 1. La persona natural debe existir porque el usuario depende de ella.
    const personaNatural = await this.personaNaturalRepository.findOne({
      where: { personaId },
    });
    if (!personaNatural) {
      throw new NotFoundException(
        'La persona natural indicada no existe',
      );
    }

    // 2. El correo no puede repetirse.
    const correoExistente = await this.usuarioRepository.findOne({
      where: { email },
    });
    if (correoExistente) {
      throw new ConflictException('El correo electrónico ya está registrado');
    }

    // 3. Una persona natural solo puede tener un usuario (relación 1:1).
    const usuarioDePersona = await this.usuarioRepository.findOne({
      where: { personaId },
    });
    if (usuarioDePersona) {
      throw new ConflictException(
        'La persona natural ya tiene un usuario asignado',
      );
    }

    // 4. Nunca se guarda la contraseña en texto plano.
    const passwordHash = await hashPassword(password);
    const nuevoUsuario = this.usuarioRepository.create({
      personaId,
      email,
      passwordHash,
    });

    const usuarioGuardado = await this.usuarioRepository.save(nuevoUsuario);
    return this.sinPasswordHash(usuarioGuardado);
  }

  findAll() {
    return this.usuarioRepository.find({
      relations: { personaNatural: true },
    });
  }

  async findOne(id: string) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
      relations: { personaNatural: true },
    });
    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }
    return usuario;
  }

  async update(id: string, updateUsuarioDto: UpdateUsuarioDto) {
    const usuario = await this.usuarioRepository.findOneBy({ id });
    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const { email, password, estado } = updateUsuarioDto;

    if (email !== undefined) {
      const correoExistente = await this.usuarioRepository.findOne({
        where: { email },
      });
      if (correoExistente && correoExistente.id !== id) {
        throw new ConflictException('El correo electrónico ya está registrado');
      }
      usuario.email = email;
    }

    if (estado !== undefined) {
      usuario.estado = estado;
    }

    if (password !== undefined) {
      if (password.trim().length === 0) {
        throw new BadRequestException('El password no puede estar vacío');
      }
      usuario.passwordHash = await hashPassword(password);
    }

    const usuarioGuardado = await this.usuarioRepository.save(usuario);
    return this.sinPasswordHash(usuarioGuardado);
  }

  async remove(id: string) {
    const usuario = await this.usuarioRepository.findOneBy({ id });
    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }
    await this.usuarioRepository.remove(usuario);
    return { message: 'Usuario eliminado correctamente' };
  }

  private sinPasswordHash(usuario: Usuario) {
    const { passwordHash: _passwordHash, ...usuarioSeguro } = usuario;
    return usuarioSeguro;
  }
}
