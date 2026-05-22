import { useCallback, useEffect, useRef, useState } from 'react';
import { CHALLENGE_DURATION_MS } from '../constants/challenge.constants';
import { WebAudioVolumeDetector } from '../services/audio/WebAudioVolumeDetector';
import { TieredDiscountCalculator } from '../services/discount/TieredDiscountCalculator';
import type { IAudioVolumeDetector } from '../types/audio.types';
import type { IDiscountCalculator } from '../types/discount.types';

interface UseIceCreamChallengeOptions {
  audioDetector?: IAudioVolumeDetector;
  discountCalculator?: IDiscountCalculator;
  durationMs?: number;
}

interface UseIceCreamChallengeResult {
  volume: number;
  discount: number;
  isListening: boolean;
  startListening: () => Promise<void>;
  errorMessage: string | null;
}

export function useIceCreamChallenge(
  options: UseIceCreamChallengeOptions = {},
): UseIceCreamChallengeResult {
  const {
    audioDetector = new WebAudioVolumeDetector(),
    discountCalculator = new TieredDiscountCalculator(),
    durationMs = CHALLENGE_DURATION_MS,
  } = options;

  const [volume, setVolume] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const volumeRef = useRef(0);
  const stopTimerRef = useRef<number | null>(null);
  const audioDetectorRef = useRef(audioDetector);

  useEffect(() => {
    audioDetectorRef.current = audioDetector;
  }, [audioDetector]);

  const clearStopTimer = useCallback(() => {
    if (stopTimerRef.current !== null) {
      window.clearTimeout(stopTimerRef.current);
      stopTimerRef.current = null;
    }
  }, []);

  const stopListening = useCallback(() => {
    clearStopTimer();
    audioDetectorRef.current.stop();
    setIsListening(false);
    setDiscount(discountCalculator.calculate(volumeRef.current));
  }, [clearStopTimer, discountCalculator]);

  const startListening = useCallback(async () => {
    setErrorMessage(null);
    setDiscount(0);
    setVolume(0);
    volumeRef.current = 0;

    try {
      await audioDetectorRef.current.start(({ normalized }) => {
        volumeRef.current = normalized;
        setVolume(normalized);
      });

      setIsListening(true);

      clearStopTimer();
      stopTimerRef.current = window.setTimeout(() => {
        stopListening();
      }, durationMs);
    } catch {
      setErrorMessage('Microphone permission denied.');
      setIsListening(false);
    }
  }, [clearStopTimer, durationMs, stopListening]);

  useEffect(() => {
    return () => {
      clearStopTimer();
      audioDetectorRef.current.stop();
    };
  }, [clearStopTimer]);

  return {
    volume,
    discount,
    isListening,
    startListening,
    errorMessage,
  };
}
