import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { MeterHistory } from './entities/meter-history.entity';
import { MeterStatus } from './entities/meter-status.entity';
import { VehicleHistory } from './entities/vehicle-history.entity';
import { VehicleStatus } from './entities/vehicle-status.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'soap@123',
      database: process.env.DB_NAME || 'ingestion',
      entities: [MeterHistory, MeterStatus, VehicleHistory, VehicleStatus],
      synchronize: true,
    }),
  ],
})
export class DatabaseModule implements OnModuleInit {
  constructor(private dataSource: DataSource) {}

  async onModuleInit() {
    try {
      await this.dataSource.query('SELECT 1');
      console.log('✅ Database connection established successfully');
    } catch (err) {
      console.error('❌ Database connection failed:', err.message);
    }
  }
}
