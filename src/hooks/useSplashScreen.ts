import { useEffect, useState } from 'react';
import { SPLASH_EXIT_MS, SPLASH_VISIBLE_MS } from '../constants/splash.constants';

type SplashPhase = 'entering' | 'visible' | 'exiting' | 'done';

export function useSplashScreen(): {
  isSplashDone: boolean;
  splashPhase: SplashPhase;
} {
  const [phase, setPhase] = useState<SplashPhase>('entering');

  useEffect(() => {
    const visibleTimer = window.setTimeout(() => {
      setPhase('visible');
    }, 50);

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, SPLASH_VISIBLE_MS);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, SPLASH_VISIBLE_MS + SPLASH_EXIT_MS);

    return () => {
      window.clearTimeout(visibleTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return {
    isSplashDone: phase === 'done',
    splashPhase: phase,
  };
}
