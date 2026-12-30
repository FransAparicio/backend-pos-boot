import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMarcaDto } from './dto/create-marca.dto.js';
import { UpdateMarcaDto } from './dto/update-marca.dto.js';
import { Marca } from './entities/marca.entity.js';
import { Producto } from '../producto/entities/producto.entity.js';

@Injectable()
export class MarcaService {
  constructor(
    @InjectRepository(Marca)
    private readonly marcaRepository: Repository<Marca>,
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  async create(createMarcaDto: CreateMarcaDto) {
    const { nombre, descripcion, estado } = createMarcaDto;

    // El nombre de la marca es único.
    const marcaExistente = await this.marcaRepository.findOne({
      where: { nombre },
    });
    if (marcaExistente) {
      throw new ConflictException('Ya existe una marca con ese nombre');
    }

    const nuevaMarca = this.marcaRepository.create({
      nombre,
      descripcion,
      estado,
    });
    return this.marcaRepository.save(nuevaMarca);
  }

  findAll() {
    return this.marcaRepository.find();
  }

  async findOne(id: number) {
    const marca = await this.marcaRepository.findOne({ where: { id } });
    if (!marca) {
      throw new NotFoundException('Marca no encontrada');
    }
    return marca;
  }

  async update(id: number, updateMarcaDto: UpdateMarcaDto) {
    const marca = await this.marcaRepository.findOne({ where: { id } });
    if (!marca) {
      throw new NotFoundException('Marca no encontrada');
    }

    const { nombre, descripcion, estado } = updateMarcaDto;

    if (nombre !== undefined) {
      const marcaExistente = await this.marcaRepository.findOne({
        where: { nombre },
      });
      if (marcaExistente && marcaExistente.id !== id) {
        throw new ConflictException('Ya existe una marca con ese nombre');
      }
      marca.nombre = nombre;
    }

    if (descripcion !== undefined) {
      marca.descripcion = descripcion;
    }

    if (estado !== undefined) {
      marca.estado = estado;
    }

    return this.marcaRepository.save(marca);
  }

  async remove(id: number) {
    const marca = await this.marcaRepository.findOne({ where: { id } });
    if (!marca) {
      throw new NotFoundException('Marca no encontrada');
    }

    const productosAsociados = await this.productoRepository.count({
      where: { marca: { id } },
    });
    if (productosAsociados > 0) {
      throw new ConflictException(
        'No se puede eliminar la marca porque tiene productos asociados',
      );
    }

    await this.marcaRepository.remove(marca);
    return { message: 'Marca eliminada correctamente' };
  }
}
