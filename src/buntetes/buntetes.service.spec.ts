import { Test, TestingModule } from '@nestjs/testing';
import { BuntetesService } from './buntetes.service.js';

describe('BuntetesService', () => {
  let service: BuntetesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BuntetesService],
    }).compile();

    service = module.get<BuntetesService>(BuntetesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
