import { Injectable } from '@nestjs/common';
import { CreatePersonasNaturaleDto } from './dto/create-personas-naturale.dto.js';
import { UpdatePersonasNaturaleDto } from './dto/update-personas-naturale.dto.js';

@Injectable()
export class PersonasNaturalesService {
  create(createPersonasNaturaleDto: CreatePersonasNaturaleDto) {
    return 'This action adds a new personasNaturale';
  }

  findAll() {
    return `This action returns all personasNaturales`;
  }

  findOne(id: number) {
    return `This action returns a #${id} personasNaturale`;
  }

  update(id: number, updatePersonasNaturaleDto: UpdatePersonasNaturaleDto) {
    return `This action updates a #${id} personasNaturale`;
  }

  remove(id: number) {
    return `This action removes a #${id} personasNaturale`;
  }
}
