import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VehicleHistory } from '../database/entities/vehicle-history.entity';
import { MeterHistory } from '../database/entities/meter-history.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(VehicleHistory)
    private vehicleHistoryRepo: Repository<VehicleHistory>,
    @InjectRepository(MeterHistory)
    private meterHistoryRepo: Repository<MeterHistory>,
  ) {}

  async getPerformance(vehicleId: string) {
    try {
      const result = await this.vehicleHistoryRepo.query(
        `
        SELECT 
          SUM(v."kwhDeliveredDc") AS total_dc,
          SUM(m."kwhConsumedAc") AS total_ac,
          SUM(v."kwhDeliveredDc") / NULLIF(SUM(m."kwhConsumedAc"),0) AS efficiency,
          AVG(v."batteryTemp") AS avg_temp
        FROM "vehicle_history" v
        JOIN "meter_history" m 
          ON v."timestamp" = m."timestamp"
        WHERE v."vehicleId" = $1
          AND v."timestamp" >= NOW() - INTERVAL '24 HOURS'
        `,
        [vehicleId],
      );

      return {
        vehicleId,
        totalAc: Number(result[0].total_ac) || 0,
        totalDc: Number(result[0].total_dc) || 0,
        efficiency: Number(result[0].efficiency) || 0,
        avgBatteryTemp: Number(result[0].avg_temp) || 0,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        `Analytics query failed: ${error.message}`,
      );
    }
  }
}
