import { Test, TestingModule } from '@nestjs/testing';
import { PersonasNaturalesService } from './personas-naturales.service.js';

describe('PersonasNaturalesService', () => {
  let service: PersonasNaturalesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PersonasNaturalesService],
    }).compile();

    service = module.get<PersonasNaturalesService>(PersonasNaturalesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
