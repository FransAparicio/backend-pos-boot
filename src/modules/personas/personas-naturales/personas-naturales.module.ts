import { Module } from '@nestjs/common';
import { PersonasNaturalesService } from './personas-naturales.service.js';
import { PersonasNaturalesController } from './personas-naturales.controller.js';

@Module({
  controllers: [PersonasNaturalesController],
  providers: [PersonasNaturalesService],
})
export class PersonasNaturalesModule {}
