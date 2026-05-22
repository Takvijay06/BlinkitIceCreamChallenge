import { IceCreamChallenge } from './components/ice-cream-challenge/IceCreamChallenge';
import { SplashScreen } from './components/splash/SplashScreen';
import { useSplashScreen } from './hooks/useSplashScreen';
import './styles/ice-cream-challenge.css';
import './styles/splash.css';

export default function App() {
  const { isSplashDone, splashPhase } = useSplashScreen();
  const showSplash = splashPhase !== 'done';
  const activeSplashPhase =
    splashPhase === 'done' ? 'exiting' : splashPhase;

  return (
    <>
      {showSplash && <SplashScreen phase={activeSplashPhase} />}
      <div className={`app-content ${isSplashDone ? 'app-content--visible' : 'app-content--hidden'}`}>
        <IceCreamChallenge />
      </div>
    </>
  );
}
