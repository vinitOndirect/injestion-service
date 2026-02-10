// meter.status.entity.ts
import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('meter_status')
export class MeterStatus {
  @PrimaryColumn()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
