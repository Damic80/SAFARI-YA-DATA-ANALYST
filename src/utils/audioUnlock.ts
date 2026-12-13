// Shared AudioContext singleton so unlocking on any button click (including navigation from Maktaba/Header)
// unlocks Web Audio playback across the entire classroom session.
let sharedCtx: AudioContext | null = null;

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
