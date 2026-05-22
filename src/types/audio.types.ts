export interface VolumeReading {
  normalized: number;
}

export interface AudioVolumeDetectorConfig {
  fftSize?: number;
  maxVolume?: number;
}

export interface IAudioVolumeDetector {
  start(onVolumeChange: (reading: VolumeReading) => void): Promise<void>;
  stop(): void;
  isActive(): boolean;
}
