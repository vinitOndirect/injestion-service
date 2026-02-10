import { Controller, Post, Body } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { MeterStreamDto } from './dto/meter-stream.dto';
import { VehicleStreamDto } from './dto/vehicle-stream.dto';

@Controller('v1/ingest')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post('meter')
  async ingestMeter(@Body() meterData: MeterStreamDto) {
    return this.ingestionService.handleMeterStream(meterData);
  }

  @Post('vehicle')
  async ingestVehicle(@Body() vehicleData: VehicleStreamDto) {
    return this.ingestionService.handleVehicleStream(vehicleData);
  }
}
