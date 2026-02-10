import { Injectable } from '@nestjs/common';
import { MeterStreamDto } from './dto/meter-stream.dto';
import { VehicleStreamDto } from './dto/vehicle-stream.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterHistory } from '../database/entities/meter-history.entity';
import { MeterStatus } from '../database/entities/meter-status.entity';
import { VehicleHistory } from '../database/entities/vehicle-history.entity';
import { VehicleStatus } from '../database/entities/vehicle-status.entity';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(MeterHistory)
    private meterHistoryRepo: Repository<MeterHistory>,
    @InjectRepository(MeterStatus)
    private meterStatusRepo: Repository<MeterStatus>,
    @InjectRepository(VehicleHistory)
    private vehicleHistoryRepo: Repository<VehicleHistory>,
    @InjectRepository(VehicleStatus)
    private vehicleStatusRepo: Repository<VehicleStatus>,
  ) {}

  async handleMeterStream(data: MeterStreamDto) {
    // Insert operation - THE cold storage
    await this.meterHistoryRepo.insert({
      meterId: data.meterId,
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
      timestamp: data.timestamp,
    });

    // Upsert operation - THE hot storage
    await this.meterStatusRepo.upsert(
      {
        meterId: data.meterId,
        kwhConsumedAc: data.kwhConsumedAc,
        voltage: data.voltage,
        timestamp: data.timestamp,
      },
      ['meterId'],
    );

    return { status: 'ok' };
  }

  async handleVehicleStream(data: VehicleStreamDto) {
    await this.vehicleHistoryRepo.insert({
      vehicleId: data.vehicleId,
      soc: data.soc,
      kwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
      timestamp: data.timestamp,
    });

    await this.vehicleStatusRepo.upsert(
      {
        vehicleId: data.vehicleId,
        soc: data.soc,
        kwhDeliveredDc: data.kwhDeliveredDc,
        batteryTemp: data.batteryTemp,
        timestamp: data.timestamp,
      },
      ['vehicleId'],
    );

    return { status: 'ok' };
  }
}
