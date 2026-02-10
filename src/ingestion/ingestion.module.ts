// ingestion.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import { MeterHistory } from '../database/entities/meter-history.entity';
import { MeterStatus } from '../database/entities/meter-status.entity';
import { VehicleHistory } from '../database/entities/vehicle-history.entity';
import { VehicleStatus } from '../database/entities/vehicle-status.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterHistory,
      MeterStatus,
      VehicleHistory,
      VehicleStatus,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}
