import type { DiscountTier } from '../types/discount.types';

export const CHALLENGE_DURATION_MS = 6_000;

export const DEFAULT_DISCOUNT_TIERS: DiscountTier[] = [
  { minVolume: 70, discountPercent: 50 },
  { minVolume: 40, discountPercent: 25 },
  { minVolume: 0, discountPercent: 10 },
];

export const AUDIO_CONFIG = {
  fftSize: 256,
  maxVolume: 100,
} as const;
