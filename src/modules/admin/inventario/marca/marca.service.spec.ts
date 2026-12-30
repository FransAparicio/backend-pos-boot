import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { MarcaService } from './marca.service.js';
import { Marca } from './entities/marca.entity.js';
import { Producto } from '../producto/entities/producto.entity.js';

describe('MarcaService', () => {
  let service: MarcaService;

  const marcaRepository = {
    findOne: vi.fn(),
    find: vi.fn(),
    create: vi.fn((data) => data),
    save: vi.fn(async (data) => ({ id: 1, ...data })),
    remove: vi.fn(),
  };

  const productoRepository = {
    count: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MarcaService,
        {
          provide: getRepositoryToken(Marca),
          useValue: marcaRepository,
        },
        {
          provide: getRepositoryToken(Producto),
          useValue: productoRepository,
        },
      ],
    }).compile();

    service = module.get<MarcaService>(MarcaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('lanza ConflictException si el nombre ya existe al crear', async () => {
    marcaRepository.findOne.mockResolvedValue({ id: 1, nombre: 'Nike' });

    await expect(service.create({ nombre: 'Nike' })).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('crea la marca cuando el nombre no existe', async () => {
    marcaRepository.findOne.mockResolvedValue(null);

    const result = await service.create({
      nombre: 'Nike',
      descripcion: 'Ropa deportiva',
    });

    expect(marcaRepository.save).toHaveBeenCalled();
    expect(result).toMatchObject({ nombre: 'Nike' });
  });

  it('lanza NotFoundException si la marca no existe', async () => {
    marcaRepository.findOne.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('lanza ConflictException si se actualiza con un nombre ya existente', async () => {
    marcaRepository.findOne
      .mockResolvedValueOnce({ id: 1, nombre: 'Nike' })
      .mockResolvedValueOnce({ id: 2, nombre: 'Adidas' });

    await expect(service.update(1, { nombre: 'Adidas' })).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('lanza ConflictException al eliminar una marca con productos asociados', async () => {
    marcaRepository.findOne.mockResolvedValue({ id: 1, nombre: 'Nike' });
    productoRepository.count.mockResolvedValue(2);

    await expect(service.remove(1)).rejects.toBeInstanceOf(ConflictException);
    expect(marcaRepository.remove).not.toHaveBeenCalled();
  });

  it('elimina la marca cuando no tiene productos asociados', async () => {
    marcaRepository.findOne.mockResolvedValue({ id: 1, nombre: 'Nike' });
    productoRepository.count.mockResolvedValue(0);

    await expect(service.remove(1)).resolves.toEqual({
      message: 'Marca eliminada correctamente',
    });
    expect(marcaRepository.remove).toHaveBeenCalled();
  });
});
