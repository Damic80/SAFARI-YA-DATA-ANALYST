// Shared AudioContext + HTMLAudioElement singletons so unlocking on any button click
// (including navigation from Maktaba/Header) unlocks playback across the entire session.
let sharedCtx: AudioContext | null = null;
let sharedHtmlAudio: HTMLAudioElement | null = null;
let htmlAudioPrimed = false;

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

export function getUnlockedAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!sharedCtx || sharedCtx.state === 'closed') {
    sharedCtx = new Ctx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  try {
    const b = sharedCtx.createBuffer(1, 1, 22050);
    const s = sharedCtx.createBufferSource();
    s.buffer = b;
    s.connect(sharedCtx.destination);
    s.start(0);
  } catch {
    // ignore unlock ping failure
  }
  return sharedCtx;
}

export function getSharedHtmlAudio(primeSilentIfFresh = false): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedHtmlAudio) {
    sharedHtmlAudio = new Audio();
    sharedHtmlAudio.preload = 'auto';
  }
  if (primeSilentIfFresh && !htmlAudioPrimed) {
    htmlAudioPrimed = true;
    try {
      sharedHtmlAudio.src = SILENT_WAV_DATA_URI;
      const p = sharedHtmlAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (sharedHtmlAudio && sharedHtmlAudio.src === SILENT_WAV_DATA_URI) {
            sharedHtmlAudio.pause();
          }
        }).catch(() => {});
      }
    } catch {
      // ignore silent prime error
    }
  }
  return sharedHtmlAudio;
}

export function markHtmlAudioUnlocked(): void {
  htmlAudioPrimed = true;
}
