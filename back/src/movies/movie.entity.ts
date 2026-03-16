import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Saga } from '../sagas/saga.entity';

@Entity('movies')
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ManyToOne(() => Saga, (saga) => saga.movies, { nullable: true, eager: true })
  @JoinColumn({ name: 'saga_id' })
  saga: Saga | null;
}
