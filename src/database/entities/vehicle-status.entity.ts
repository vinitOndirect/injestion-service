// vehicle.status.entity.ts
import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('vehicle_status')
export class VehicleStatus {
  @PrimaryColumn()
  vehicleId: string;

  @Column('float')
  soc: number;

  @Column('float')
  kwhDeliveredDc: number;

  @Column('float')
  batteryTemp: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
