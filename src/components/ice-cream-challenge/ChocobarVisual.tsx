interface ChipPlacement {
  top?: string;
  bottom?: string;
  left: string;
  rotate: number;
  width: number;
  height: number;
  variant?: 'light' | 'dark';
}

const SHELL_CHIPS: ChipPlacement[] = [
  { top: '6%', left: '18%', rotate: -20, width: 28, height: 22, variant: 'dark' },
  { top: '16%', left: '52%', rotate: 38, width: 24, height: 20, variant: 'light' },
  { top: '26%', left: '10%', rotate: 14, width: 26, height: 21, variant: 'light' },
  { top: '36%', left: '58%', rotate: -32, width: 22, height: 18, variant: 'dark' },
  { top: '46%', left: '26%', rotate: 22, width: 28, height: 22, variant: 'dark' },
  { top: '56%', left: '60%', rotate: -18, width: 24, height: 19, variant: 'light' },
  { top: '68%', left: '14%', rotate: 8, width: 26, height: 21, variant: 'light' },
  { top: '78%', left: '48%', rotate: -24, width: 22, height: 18, variant: 'dark' },
];

const FILL_CHIPS: ChipPlacement[] = [
  { bottom: '6%', left: '18%', rotate: -18, width: 26, height: 21, variant: 'dark' },
  { bottom: '22%', left: '46%', rotate: 28, width: 24, height: 19, variant: 'light' },
  { bottom: '38%', left: '22%', rotate: -30, width: 28, height: 22, variant: 'dark' },
  { bottom: '54%', left: '56%', rotate: 16, width: 22, height: 18, variant: 'light' },
  { bottom: '68%', left: '34%', rotate: -12, width: 26, height: 21, variant: 'dark' },
];

interface ChocobarVisualProps {
  fillPercent: number;
  isListening: boolean;
}

function ChocoChips({
  chips,
  layer,
}: {
  chips: ChipPlacement[];
  layer: 'shell' | 'fill';
}) {
  return (
    <div className={`choco-chips choco-chips--${layer}`} aria-hidden="true">
      {chips.map((chip, index) => (
        <span
          key={`${layer}-${index}`}
          className={`choco-chip choco-chip--${chip.variant ?? 'dark'}`}
          style={{
            top: chip.top,
            bottom: chip.bottom,
            left: chip.left,
            width: chip.width,
            height: chip.height,
            transform: `rotate(${chip.rotate}deg)`,
          }}
        >
          <span className="choco-chip-body" />
          <span className="choco-chip-highlight" />
          <span className="choco-chip-ridge" />
        </span>
      ))}
    </div>
  );
}

export function ChocobarVisual({ fillPercent, isListening }: ChocobarVisualProps) {
  return (
    <div className="icecream-wrapper">
      <div className={`chocobar ${isListening ? 'chocobar--active' : ''}`}>
        <div className="chocobar-shell">
          <div className="chocobar-texture" aria-hidden="true" />
          <ChocoChips chips={SHELL_CHIPS} layer="shell" />
          <div className="chocobar-shine" aria-hidden="true" />
          <div className="chocobar-drip" aria-hidden="true" />

          <div className="fill" style={{ height: `${fillPercent}%` }}>
            <ChocoChips chips={FILL_CHIPS} layer="fill" />
            <div className="fill-surface" aria-hidden="true">
              <div className="fill-wave" />
            </div>
            <div className="fill-shimmer" aria-hidden="true" />
            <div className="fill-bubbles" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="stick">
        <div className="stick-grain" aria-hidden="true" />
      </div>

      <div className="icecream-shadow" aria-hidden="true" />
    </div>
  );
}
