export interface DiscountTier {
  minVolume: number;
  discountPercent: number;
}

export interface IDiscountCalculator {
  calculate(volume: number): number;
}
