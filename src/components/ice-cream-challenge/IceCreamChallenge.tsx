import { useEffect } from 'react';
import { useIceCreamChallenge } from '../../hooks/useIceCreamChallenge';
import { ChallengeHeader } from './ChallengeHeader';
import { ChocobarVisual } from './ChocobarVisual';
import { DiscountDisplay } from './DiscountDisplay';
import { Footer } from './Footer';
import { StartScreamButton } from './StartScreamButton';
import { VolumeMeter } from './VolumeMeter';

export function IceCreamChallenge() {
  const { volume, discount, isListening, startListening, errorMessage } =
    useIceCreamChallenge();

  useEffect(() => {
    if (errorMessage) {
      window.alert(errorMessage);
    }
  }, [errorMessage]);

  return (
    <div className="container">
      <div className="card">
        <ChallengeHeader />
        <ChocobarVisual fillPercent={volume} isListening={isListening} />
        {discount <= 0 && <VolumeMeter volume={volume} />}
        <DiscountDisplay discount={discount} />
        <StartScreamButton isListening={isListening} onStart={() => void startListening()} />
      </div>
      <Footer />
    </div>
  );
}
