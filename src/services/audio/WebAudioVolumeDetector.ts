import { AUDIO_CONFIG } from '../../constants/challenge.constants';
import type {
  AudioVolumeDetectorConfig,
  IAudioVolumeDetector,
  VolumeReading,
} from '../../types/audio.types';

type VolumeCallback = (reading: VolumeReading) => void;

export class WebAudioVolumeDetector implements IAudioVolumeDetector {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private dataArray: Uint8Array<ArrayBuffer> | null = null;
  private animationFrameId: number | null = null;
  private active = false;
  private onVolumeChange: VolumeCallback | null = null;

  private readonly config: AudioVolumeDetectorConfig;

  constructor(config: AudioVolumeDetectorConfig = AUDIO_CONFIG) {
    this.config = config;
  }

  async start(onVolumeChange: VolumeCallback): Promise<void> {
    if (this.active) {
      return;
    }

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const AudioContextClass =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioContextClass) {
      throw new Error('Web Audio API is not supported in this browser.');
    }

    const audioContext = new AudioContextClass();
    const analyser = audioContext.createAnalyser();
    const microphone = audioContext.createMediaStreamSource(stream);

    analyser.fftSize = this.config.fftSize ?? AUDIO_CONFIG.fftSize;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    microphone.connect(analyser);

    this.audioContext = audioContext;
    this.analyser = analyser;
    this.dataArray = dataArray;
    this.onVolumeChange = onVolumeChange;
    this.active = true;

    this.detectVolume();
  }

  stop(): void {
    this.active = false;

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    if (this.audioContext) {
      void this.audioContext.close();
      this.audioContext = null;
    }

    this.analyser = null;
    this.dataArray = null;
    this.onVolumeChange = null;
  }

  isActive(): boolean {
    return this.active;
  }

  private detectVolume = (): void => {
    if (!this.active || !this.analyser || !this.dataArray || !this.onVolumeChange) {
      return;
    }

    this.analyser.getByteFrequencyData(this.dataArray);

    let sum = 0;
    for (let index = 0; index < this.dataArray.length; index += 1) {
      sum += this.dataArray[index];
    }

    const average = sum / this.dataArray.length;
    const maxVolume = this.config.maxVolume ?? AUDIO_CONFIG.maxVolume;
    const normalized = Math.min(maxVolume, Math.floor(average));

    this.onVolumeChange({ normalized });

    this.animationFrameId = requestAnimationFrame(this.detectVolume);
  };
}
