// meter.history.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('meter_history')
export class MeterHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Index()
  @Column()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Index()
  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
