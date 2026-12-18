import { Test, TestingModule } from '@nestjs/testing';
import { UnidadMedidaController } from './unidad_medida.controller.js';
import { UnidadMedidaService } from './unidad_medida.service.js';

describe('UnidadMedidaController', () => {
  let controller: UnidadMedidaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UnidadMedidaController],
      providers: [UnidadMedidaService],
    }).compile();

    controller = module.get<UnidadMedidaController>(UnidadMedidaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
