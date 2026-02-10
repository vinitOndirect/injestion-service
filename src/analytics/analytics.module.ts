import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { VehicleHistory } from '../database/entities/vehicle-history.entity';
import { MeterHistory } from '../database/entities/meter-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VehicleHistory, MeterHistory])],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
