import { Test, TestingModule } from '@nestjs/testing';
import { PersonasNaturalesController } from './personas-naturales.controller.js';
import { PersonasNaturalesService } from './personas-naturales.service.js';

describe('PersonasNaturalesController', () => {
  let controller: PersonasNaturalesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PersonasNaturalesController],
      providers: [PersonasNaturalesService],
    }).compile();

    controller = module.get<PersonasNaturalesController>(PersonasNaturalesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
