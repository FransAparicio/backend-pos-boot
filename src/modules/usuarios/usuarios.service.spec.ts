import { Test, TestingModule } from '@nestjs/testing';
import { UsuariosService } from './usuarios.service.js';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity.js';
import { PersonaNatural } from '../personas/entities/personas-natural.entity.js';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { verifyPassword } from './utils/password.util.js';

describe('UsuariosService', () => {
  let service: UsuariosService;

  const usuarioRepository = {
    findOne: vi.fn(),
    findOneBy: vi.fn(),
    find: vi.fn(),
    create: vi.fn((data) => data),
    save: vi.fn(async (data) => ({ id: 'uuid-usuario', ...data })),
    remove: vi.fn(),
  };

  const personaNaturalRepository = {
    findOne: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsuariosService,
        {
          provide: getRepositoryToken(Usuario),
          useValue: usuarioRepository,
        },
        {
          provide: getRepositoryToken(PersonaNatural),
          useValue: personaNaturalRepository,
        },
      ],
    }).compile();

    service = module.get<UsuariosService>(UsuariosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('lanza NotFoundException si la persona natural no existe', async () => {
    personaNaturalRepository.findOne.mockResolvedValue(null);

    await expect(
      service.create({
        personaId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        email: 'user@test.com',
        password: 'Password123',
      }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('lanza ConflictException si el correo ya existe', async () => {
    personaNaturalRepository.findOne.mockResolvedValue({
      personaId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    });
    usuarioRepository.findOne.mockResolvedValueOnce({ id: 'otro-id' });

    await expect(
      service.create({
        personaId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        email: 'user@test.com',
        password: 'Password123',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('crea el usuario con password hash y sin exponer el hash', async () => {
    personaNaturalRepository.findOne.mockResolvedValue({
      personaId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    });
    usuarioRepository.findOne
      .mockResolvedValueOnce(null) // correo no existe
      .mockResolvedValueOnce(null); // persona sin usuario

    const result = await service.create({
      personaId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      email: 'user@test.com',
      password: 'Password123',
    });

    expect(usuarioRepository.save).toHaveBeenCalled();
    const guardado = usuarioRepository.save.mock.calls[0][0];
    expect(guardado.passwordHash).not.toBe('Password123');
    expect(await verifyPassword('Password123', guardado.passwordHash)).toBe(
      true,
    );
    expect(result).not.toHaveProperty('passwordHash');
  });
});
