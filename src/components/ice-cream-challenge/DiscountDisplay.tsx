interface DiscountDisplayProps {
  discount: number;
}

export function DiscountDisplay({ discount }: DiscountDisplayProps) {
  if (discount <= 0) {
    return null;
  }

  return <div className="discount">{discount}% OFF Unlocked</div>;
}
