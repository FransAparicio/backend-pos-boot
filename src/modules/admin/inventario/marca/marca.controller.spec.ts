import { Test, TestingModule } from '@nestjs/testing';
import { MarcaController } from './marca.controller.js';
import { MarcaService } from './marca.service.js';

describe('MarcaController', () => {
  let controller: MarcaController;

  const marcaService = {
    create: vi.fn(),
    findAll: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MarcaController],
      providers: [
        {
          provide: MarcaService,
          useValue: marcaService,
        },
      ],
    }).compile();

    controller = module.get<MarcaController>(MarcaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
