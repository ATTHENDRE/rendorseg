import { Test, TestingModule } from '@nestjs/testing';
import { BuntetesController } from './buntetes.controller.js';
import { BuntetesService } from './buntetes.service.js';

describe('BuntetesController', () => {
  let controller: BuntetesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BuntetesController],
      providers: [BuntetesService],
    }).compile();

    controller = module.get<BuntetesController>(BuntetesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
