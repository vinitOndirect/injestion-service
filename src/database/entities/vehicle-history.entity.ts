// vehicle.history.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('vehicle_history')
export class VehicleHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Index()
  @Column()
  vehicleId: string;

  @Column('float')
  soc: number;

  @Column('float')
  kwhDeliveredDc: number;

  @Column('float')
  batteryTemp: number;

  @Index()
  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
