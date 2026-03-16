import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Saga } from './saga.entity';

@Injectable()
export class SagasService {
  constructor(
    @InjectRepository(Saga)
    private readonly sagaRepository: Repository<Saga>,
  ) {}

  findAll(): Promise<Saga[]> {
    return this.sagaRepository.find({ relations: ['movies'] });
  }

  async findOne(id: number): Promise<Saga> {
    const saga = await this.sagaRepository.findOne({
      where: { id },
      relations: ['movies'],
    });
    if (!saga) throw new NotFoundException(`Saga #${id} not found`);
    return saga;
  }

  create(name: string): Promise<Saga> {
    const saga = this.sagaRepository.create({ name });
    return this.sagaRepository.save(saga);
  }

  async update(id: number, name: string): Promise<Saga> {
    const saga = await this.findOne(id);
    saga.name = name;
    return this.sagaRepository.save(saga);
  }

  async remove(id: number): Promise<void> {
    const saga = await this.findOne(id);
    await this.sagaRepository.remove(saga);
  }
}
