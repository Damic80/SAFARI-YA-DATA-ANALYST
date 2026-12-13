import { LESSON_SLIDES, SYSTEM_AUDIO } from '../data/lessons';

// Shared singleton audio cache, priority background preloader, and HTMLAudio unlocker.
// Keeps downloaded MP3 Blobs in memory across tab switches so playback starts in <15ms
// with zero HTTP range stalls or mid-sentence buffering.

let sharedHtmlAudio: HTMLAudioElement | null = null;
let htmlAudioPrimed = false;
let intendedAudioTag = '';

const blobUrlCache = new Map<string, string>();
const inflightDownloads = new Map<string, Promise<string | null>>();

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

export function resolveAudioUrl(relPath: string): string {
  const clean = relPath.replace(/^\/+/, '');
  if (typeof window !== 'undefined') {
    const base = import.meta.env.BASE_URL || './';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    if (normalizedBase.startsWith('./') || normalizedBase === '') {
      return new URL(clean, document.baseURI || window.location.href).href;
    }
    return new URL(`${normalizedBase}${clean}`, window.location.origin).href;
  }
  return `./${clean}`;
}

export function getCachedBlobUrl(relPath: string): string | null {
  if (!relPath) return null;
  return blobUrlCache.get(relPath) || null;
}

export function setIntendedAudioTag(tag: string): void {
  intendedAudioTag = tag;
}

export function getSharedHtmlAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedHtmlAudio) {
    sharedHtmlAudio = new Audio();
    sharedHtmlAudio.preload = 'auto';
  }
  return sharedHtmlAudio;
}

export function markHtmlAudioUnlocked(): void {
  htmlAudioPrimed = true;
}

// Call inside any synchronous click/submit handler when actual audio playback
// will start asynchronously (e.g. navigating from Maktaba to Darasa).
export function primeHtmlAudioForGesture(): HTMLAudioElement | null {
  const audio = getSharedHtmlAudio();
  if (!audio) return null;
  if (htmlAudioPrimed) return audio;

  htmlAudioPrimed = true;
  if (!intendedAudioTag) {
    intendedAudioTag = '__prime__';
    try {
      audio.src = SILENT_WAV_DATA_URI;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          // Only pause if no real lesson clip replaced the silent prime
          if (sharedHtmlAudio && intendedAudioTag === '__prime__') {
            sharedHtmlAudio.pause();
            intendedAudioTag = '';
          }
        }).catch(() => {
          if (intendedAudioTag === '__prime__') {
            intendedAudioTag = '';
          }
        });
      }
    } catch {
      if (intendedAudioTag === '__prime__') {
        intendedAudioTag = '';
      }
    }
  }
  return audio;
}

async function downloadMp3Once(relPath: string, timeoutMs: number): Promise<string | null> {
  const url = resolveAudioUrl(relPath);
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('text/html')) return null;
    const buf = await res.arrayBuffer();
    if (buf.byteLength < 1500) return null;
    const blob = new Blob([buf], { type: 'audio/mpeg' });
    const blobUrl = URL.createObjectURL(blob);
    blobUrlCache.set(relPath, blobUrl);
    return blobUrl;
  } catch {
    return null;
  } finally {
    if (timer !== null) window.clearTimeout(timer);
  }
}

export function fetchAudioBlobUrl(relPath: string, timeoutMs = 15000): Promise<string | null> {
  if (!relPath) return Promise.resolve(null);
  const cached = blobUrlCache.get(relPath);
  if (cached) return Promise.resolve(cached);

  const existing = inflightDownloads.get(relPath);
  if (existing) return existing;

  const task = (async () => {
    let result = await downloadMp3Once(relPath, timeoutMs);
    if (!result) {
      await new Promise((r) => window.setTimeout(r, 350));
      result = await downloadMp3Once(relPath, timeoutMs);
    }
    return result;
  })().finally(() => {
    inflightDownloads.delete(relPath);
  });

  inflightDownloads.set(relPath, task);
  return task;
}

// Polite priority preloader (max 2 concurrent fetches so active stream is never choked)
const preloadQueue: string[] = [];
const queuedSet = new Set<string>();
let activeWorkers = 0;
const MAX_CONCURRENT_PRELOAD = 2;

function pumpPreloadQueue(): void {
  while (activeWorkers < MAX_CONCURRENT_PRELOAD && preloadQueue.length > 0) {
    const nextRel = preloadQueue.shift()!;
    queuedSet.delete(nextRel);
    if (!nextRel || blobUrlCache.has(nextRel)) continue;

    activeWorkers += 1;
    void fetchAudioBlobUrl(nextRel, 15000).finally(() => {
      activeWorkers -= 1;
      pumpPreloadQueue();
    });
  }
}

function enqueueFiles(files: string[], highPriority: boolean): void {
  const filtered = files.filter((f) => Boolean(f) && !blobUrlCache.has(f));
  if (filtered.length === 0) return;

  if (highPriority) {
    // Re-prioritize: replace queued items with high priority items first
    for (let i = filtered.length - 1; i >= 0; i--) {
      const f = filtered[i];
      const existingIdx = preloadQueue.indexOf(f);
      if (existingIdx !== -1) {
        preloadQueue.splice(existingIdx, 1);
      }
      preloadQueue.unshift(f);
      queuedSet.add(f);
    }
  } else {
    for (const f of filtered) {
      if (!queuedSet.has(f)) {
        preloadQueue.push(f);
        queuedSet.add(f);
      }
    }
  }
  pumpPreloadQueue();
}

export function prioritizeSlideAudio(slideIndex: number, excludeRel?: string): void {
  const slide = LESSON_SLIDES[slideIndex];
  const nextSlide = LESSON_SLIDES[slideIndex + 1];
  const high: string[] = [];

  if (slide) {
    for (const cue of slide.cues) {
      if (cue.audio && cue.audio !== excludeRel) high.push(cue.audio);
    }
    if (slide.audioSimple && slide.audioSimple !== excludeRel) {
      high.push(slide.audioSimple);
    }
  }

  high.push(
    SYSTEM_AUDIO.check.filename,
    SYSTEM_AUDIO.praise.filename,
    SYSTEM_AUDIO.checkAfterSimple.filename,
    SYSTEM_AUDIO.contactMichael.filename
  );

  if (nextSlide) {
    for (const cue of nextSlide.cues.slice(0, 2)) {
      if (cue.audio && cue.audio !== excludeRel) high.push(cue.audio);
    }
  }

  enqueueFiles(high, true);
}

let initialWarmupDone = false;

export function warmupInitialAudio(currentSlideIndex = 0): void {
  if (initialWarmupDone) return;
  initialWarmupDone = true;

  const firstFiles: string[] = [
    SYSTEM_AUDIO.intro.filename,
    SYSTEM_AUDIO.ready.filename,
    SYSTEM_AUDIO.check.filename,
    SYSTEM_AUDIO.praise.filename,
    SYSTEM_AUDIO.checkAfterSimple.filename,
    SYSTEM_AUDIO.contactMichael.filename
  ];

  const cur = LESSON_SLIDES[currentSlideIndex] || LESSON_SLIDES[0];
  if (cur) {
    for (const cue of cur.cues) firstFiles.push(cue.audio);
    firstFiles.push(cur.audioSimple);
  }
  if (currentSlideIndex !== 0 && LESSON_SLIDES[0]) {
    for (const cue of LESSON_SLIDES[0].cues.slice(0, 2)) firstFiles.push(cue.audio);
  }

  enqueueFiles(firstFiles, false);
}
