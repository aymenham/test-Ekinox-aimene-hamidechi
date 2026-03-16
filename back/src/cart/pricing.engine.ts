import { Injectable } from '@nestjs/common';
import { Movie } from '../movies/movie.entity';
import { DiscountRule } from '../discounts/discount-rule.entity';

export interface CartItem {
  movie: Movie;
  quantity: number;
}

export interface PricingBreakdown {
  lines: LineBreakdown[];
  totalBeforeDiscount: number;
  totalAfterDiscount: number;
  savings: number;
}

export interface LineBreakdown {
  label: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  discountPercent: number;
  discountedSubtotal: number;
}

@Injectable()
export class PricingEngine {
  compute(items: CartItem[], rules: DiscountRule[]): PricingBreakdown {
    const lines: LineBreakdown[] = [];

    const sagaGroups = this.groupBySaga(items);
    const standalone = items.filter((i) => !i.movie.saga);

    for (const [sagaId, groupItems] of sagaGroups.entries()) {
      const distinctMovieCount = new Set(groupItems.map((i) => i.movie.id))
        .size;
      const totalUnits = groupItems.reduce((sum, i) => sum + i.quantity, 0);
      const totalPrice = groupItems.reduce(
        (sum, i) => sum + Number(i.movie.price) * i.quantity,
        0,
      );

      const sagaRules = rules
        .filter((r) => r.saga.id === sagaId)
        .filter((r) => r.minDistinctItems <= distinctMovieCount)
        .sort((a, b) => b.minDistinctItems - a.minDistinctItems);

      const bestRule = sagaRules[0] ?? null;
      const discountPercent = bestRule ? Number(bestRule.discountPercent) : 0;
      const discountedSubtotal = totalPrice * (1 - discountPercent / 100);

      const sagaName = groupItems[0].movie.saga!.name;
      lines.push({
        label: `${sagaName} (${distinctMovieCount} distinct × ${totalUnits} units)`,
        unitPrice: Number(groupItems[0].movie.price),
        quantity: totalUnits,
        subtotal: totalPrice,
        discountPercent,
        discountedSubtotal,
      });
    }

    for (const item of standalone) {
      const subtotal = Number(item.movie.price) * item.quantity;
      lines.push({
        label: item.movie.title,
        unitPrice: Number(item.movie.price),
        quantity: item.quantity,
        subtotal,
        discountPercent: 0,
        discountedSubtotal: subtotal,
      });
    }

    const totalBeforeDiscount = lines.reduce((s, l) => s + l.subtotal, 0);
    const totalAfterDiscount = lines.reduce(
      (s, l) => s + l.discountedSubtotal,
      0,
    );

    return {
      lines,
      totalBeforeDiscount: Math.round(totalBeforeDiscount * 100) / 100,
      totalAfterDiscount: Math.round(totalAfterDiscount * 100) / 100,
      savings:
        Math.round((totalBeforeDiscount - totalAfterDiscount) * 100) / 100,
    };
  }

  private groupBySaga(items: CartItem[]): Map<number, CartItem[]> {
    const map = new Map<number, CartItem[]>();
    for (const item of items) {
      if (!item.movie.saga) continue;
      const sagaId = item.movie.saga.id;
      if (!map.has(sagaId)) map.set(sagaId, []);
      map.get(sagaId)!.push(item);
    }
    return map;
  }
}
