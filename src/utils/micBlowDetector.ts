// Web Audio API microphone blow detector for Scene 2 Interactive Birthday Cake
// Analyzes microphone airflow energy cleanly and includes graceful cleanup & fallback states.

export interface MicBlowController {
  stop: () => void;
}

export interface MicBlowCallbacks {
  onLevel: (normalizedLevel: number) => void;
  onBlowDetected: () => void;
  onError: (message: string) => void;
}

export async function startMicBlowDetection(callbacks: MicBlowCallbacks): Promise<MicBlowController> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices ||
    !navigator.mediaDevices.getUserMedia
  ) {
    callbacks.onError('Microphone access is unavailable in this browser. Tap any candle to blow it out.');
    return { stop: () => {} };
  }

  let stream: MediaStream | null = null;
  let audioCtx: AudioContext | null = null;
  let rafId = 0;
  let stopped = false;
  let sustainedFrames = 0;

  const stop = () => {
    stopped = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    if (audioCtx && audioCtx.state !== 'closed') {
      void audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  };

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });
    if (stopped) {
      stop();
      return { stop };
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }

    const source = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.65;
    source.connect(analyser);

    const freqData = new Uint8Array(analyser.frequencyBinCount);

    const monitor = () => {
      if (stopped) return;
      analyser.getByteFrequencyData(freqData);

      // Blowing into a mic creates sustained broadband/low-frequency airflow turbulence (bins 1..28)
      let lowBandSum = 0;
      const bandEnd = Math.min(28, freqData.length);
      for (let i = 1; i < bandEnd; i++) {
        lowBandSum += freqData[i];
      }
      const avg = lowBandSum / Math.max(1, bandEnd - 1);
      const normalized = Math.min(1, avg / 145);
      callbacks.onLevel(normalized);

      if (normalized > 0.42) {
        sustainedFrames += 1;
        if (sustainedFrames >= 7) {
          stop();
          callbacks.onBlowDetected();
          return;
        }
      } else {
        sustainedFrames = Math.max(0, sustainedFrames - 1);
      }

      rafId = requestAnimationFrame(monitor);
    };

    rafId = requestAnimationFrame(monitor);
    return { stop };
  } catch {
    stop();
    callbacks.onError('Microphone permission was not granted. Use Tap to Blow Out instead.');
    return { stop };
  }
}
