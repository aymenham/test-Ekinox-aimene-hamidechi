import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Saga } from '../sagas/saga.entity';

@Entity('discount_rules')
export class DiscountRule {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Saga, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'saga_id' })
  saga: Saga;

  @Column()
  minDistinctItems: number;

  @Column('decimal', { precision: 5, scale: 2 })
  discountPercent: number;
}
