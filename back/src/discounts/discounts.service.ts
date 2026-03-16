import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DiscountRule } from './discount-rule.entity';
import { SagasService } from '../sagas/sagas.service';

@Injectable()
export class DiscountsService {
  constructor(
    @InjectRepository(DiscountRule)
    private readonly ruleRepository: Repository<DiscountRule>,
    private readonly sagasService: SagasService,
  ) {}

  findAll(): Promise<DiscountRule[]> {
    return this.ruleRepository.find({ order: { minDistinctItems: 'ASC' } });
  }

  findBySaga(sagaId: number): Promise<DiscountRule[]> {
    return this.ruleRepository.find({
      where: { saga: { id: sagaId } },
      order: { minDistinctItems: 'ASC' },
    });
  }

  async findOne(id: number): Promise<DiscountRule> {
    const rule = await this.ruleRepository.findOne({ where: { id } });
    if (!rule) throw new NotFoundException(`DiscountRule #${id} not found`);
    return rule;
  }

  async create(
    sagaId: number,
    minDistinctItems: number,
    discountPercent: number,
  ): Promise<DiscountRule> {
    const saga = await this.sagasService.findOne(sagaId);
    const rule = this.ruleRepository.create({
      saga,
      minDistinctItems,
      discountPercent,
    });
    return this.ruleRepository.save(rule);
  }

  async update(
    id: number,
    data: { minDistinctItems?: number; discountPercent?: number },
  ): Promise<DiscountRule> {
    const rule = await this.findOne(id);
    if (data.minDistinctItems !== undefined)
      rule.minDistinctItems = data.minDistinctItems;
    if (data.discountPercent !== undefined)
      rule.discountPercent = data.discountPercent;
    return this.ruleRepository.save(rule);
  }

  async remove(id: number): Promise<void> {
    const rule = await this.findOne(id);
    await this.ruleRepository.remove(rule);
  }
}
