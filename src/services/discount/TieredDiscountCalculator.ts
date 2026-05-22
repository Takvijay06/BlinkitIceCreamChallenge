import { DEFAULT_DISCOUNT_TIERS } from '../../constants/challenge.constants';
import type { DiscountTier, IDiscountCalculator } from '../../types/discount.types';

export class TieredDiscountCalculator implements IDiscountCalculator {
  private readonly tiers: DiscountTier[];

  constructor(tiers: DiscountTier[] = DEFAULT_DISCOUNT_TIERS) {
    this.tiers = tiers;
  }

  calculate(volume: number): number {
    const sortedTiers = [...this.tiers].sort(
      (left, right) => right.minVolume - left.minVolume,
    );

    const matchedTier = sortedTiers.find((tier) => volume > tier.minVolume);
    return matchedTier?.discountPercent ?? 0;
  }
}
