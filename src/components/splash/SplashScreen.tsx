import { SPLASH_OFFER } from '../../constants/splash.constants';

type SplashPhase = 'entering' | 'visible' | 'exiting';

interface SplashScreenProps {
  phase: SplashPhase;
}

export function SplashScreen({ phase }: SplashScreenProps) {
  return (
    <div className={`splash splash--${phase}`} role="presentation">
      <div className="splash-backdrop" aria-hidden="true">
        <span className="splash-sparkle splash-sparkle--1" />
        <span className="splash-sparkle splash-sparkle--2" />
        <span className="splash-sparkle splash-sparkle--3" />
        <span className="splash-sparkle splash-sparkle--4" />
      </div>

      <div className="splash-content">
        <div className="splash-icon-wrap">
          <span className="splash-icon" aria-hidden="true">
            🍦
          </span>
          <span className="splash-icon-ring" aria-hidden="true" />
        </div>

        <span className="splash-badge">{SPLASH_OFFER.badge}</span>
        <h1 className="splash-headline">{SPLASH_OFFER.headline}</h1>
        <p className="splash-offer">{SPLASH_OFFER.offer}</p>
        <p className="splash-subtext">{SPLASH_OFFER.subtext}</p>
      </div>
    </div>
  );
}
