import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  CheckCircle2,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Lightbulb,
  UserCheck,
  Sparkles,
  Phone,
  Mail,
  ArrowRight
} from 'lucide-react';
import { LESSON_SLIDES, SYSTEM_AUDIO, type LessonSlide } from '../data/lessons';
import { WhiteboardSlide } from './WhiteboardSlides';
import {
  getSharedHtmlAudio,
  getUnlockedAudioContext,
  markHtmlAudioUnlocked
} from '../utils/audioUnlock';

interface ClassroomStageProps {
  studentName: string;
  onSaveStudentName: (name: string) => void;
  completedSlides: string[];
  onMarkSlideComplete: (slideId: string) => void;
  currentSlideIndex: number;
  onChangeSlideIndex: (index: number) => void;
  onDownloadNotes: () => void;
  playRequestKey?: number;
  onPlayRequestConsumed?: () => void;
}

type LessonPhase =
  | 'onboarding'
  | 'readying'
  | 'teaching'
  | 'checking'
  | 'checking-after-simple'
  | 'contact-michael';

type NarrationMode = 'main' | 'simple';
type SystemAfterAction = 'none' | 'start-slide-1' | 'next-slide';
type ChannelKind = 'system' | 'lesson';

function resolveAsset(relPath: string): string {
  const clean = relPath.replace(/^\/+/, '');
  if (typeof window !== 'undefined') {
    const base = import.meta.env.BASE_URL || './';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    if (normalizedBase.startsWith('./') || normalizedBase === '') {
      // document.baseURI strips hashes/queries cleanly and respects subpath directories on GitHub Pages
      return new URL(clean, document.baseURI || window.location.href).href;
    }
    return new URL(`${normalizedBase}${clean}`, window.location.origin).href;
  }
  return `./${clean}`;
}

export const ClassroomStage: React.FC<ClassroomStageProps> = ({
  studentName,
  onSaveStudentName,
  completedSlides,
  onMarkSlideComplete,
  currentSlideIndex,
  onChangeSlideIndex,
  onDownloadNotes,
  playRequestKey = 0,
  onPlayRequestConsumed
}) => {
  const [nameInput, setNameInput] = useState(studentName);
  const [phase, setPhase] = useState<LessonPhase>(studentName ? 'teaching' : 'onboarding');
  const [mode, setMode] = useState<NarrationMode>('main');
  const [activeCueIndex, setActiveCueIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingClip, setIsLoadingClip] = useState(false);
  const [clipProgressPct, setClipProgressPct] = useState(0);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.15>(1);
  const [audioStatusMsg, setAudioStatusMsg] = useState<string>('');
  const [hasStartedAudioOnce, setHasStartedAudioOnce] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  // Dual-tier bulletproof playback:
  // 1) Pre-decoded Web Audio BufferSource (0ms gapless when background-cached)
  // 2) Persistent pre-unlocked HTMLAudioElement streaming (starts immediately in <150ms with zero fetch/decode blocking)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const startedCtxTimeRef = useRef<number>(0);
  const startOffsetRef = useRef<number>(0);
  const pausedOffsetRef = useRef<number>(0);
  const activeDurationRef = useRef<number>(0);
  const tickTimerRef = useRef<number | null>(null);
  const loadingWatchdogRef = useRef<number | null>(null);
  const prefetchTimerRef = useRef<number | null>(null);

  const rawBytesCacheRef = useRef<Map<string, ArrayBuffer>>(new Map());
  const inflightFetchRef = useRef<Map<string, Promise<ArrayBuffer | null>>>(new Map());
  const decodedCacheRef = useRef<Map<string, AudioBuffer>>(new Map());
  const htmlPlayerRef = useRef<HTMLAudioElement | null>(null);

  const activeChannelRef = useRef<ChannelKind>('system');
  const systemNextActionRef = useRef<SystemAfterAction>('none');
  const currentRelRef = useRef<string>('');
  const playTokenRef = useRef<number>(0);
  const lastScrolledSpotRef = useRef<string | null>(null);
  const prevSlideIndexRef = useRef<number>(currentSlideIndex);
  const handledPlayKeyRef = useRef<number>(0);

  // Synced refs for native async callbacks
  const slideIndexRef = useRef<number>(currentSlideIndex);
  slideIndexRef.current = currentSlideIndex;
  const activeCueIndexRef = useRef<number>(activeCueIndex);
  activeCueIndexRef.current = activeCueIndex;
  const modeRef = useRef<NarrationMode>(mode);
  modeRef.current = mode;
  const phaseRef = useRef<LessonPhase>(phase);
  phaseRef.current = phase;
  const playbackRateRef = useRef<1 | 1.15>(playbackRate);
  playbackRateRef.current = playbackRate;

  const slide: LessonSlide = LESSON_SLIDES[currentSlideIndex] || LESSON_SLIDES[0];

  const activeCue = useMemo(() => {
    if (phase !== 'teaching' || mode !== 'main') return null;
    return slide.cues[activeCueIndex] || slide.cues[0] || null;
  }, [phase, mode, slide, activeCueIndex]);

  const activeCueId = activeCue ? activeCue.targetId : null;

  const overallSlidePct = useMemo(() => {
    if (phase === 'checking' || phase === 'checking-after-simple' || phase === 'contact-michael') {
      return 100;
    }
    if (mode === 'simple') return clipProgressPct;
    const total = Math.max(slide.cues.length, 1);
    return Math.min(100, ((activeCueIndex + clipProgressPct / 100) / total) * 100);
  }, [phase, mode, slide.cues.length, activeCueIndex, clipProgressPct]);

  useEffect(() => {
    if (!activeCueId || lastScrolledSpotRef.current === activeCueId) return;
    lastScrolledSpotRef.current = activeCueId;
    const el = document.querySelector(`[data-spot="${activeCueId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeCueId]);

  const clearLoadingWatchdog = () => {
    if (loadingWatchdogRef.current !== null) {
      window.clearTimeout(loadingWatchdogRef.current);
      loadingWatchdogRef.current = null;
    }
  };

  const fetchAudioBytes = (relPath: string): Promise<ArrayBuffer | null> => {
    if (!relPath) return Promise.resolve(null);
    const cached = rawBytesCacheRef.current.get(relPath);
    if (cached) return Promise.resolve(cached);
    const existing = inflightFetchRef.current.get(relPath);
    if (existing) return existing;

    const url = resolveAsset(relPath);
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? window.setTimeout(() => controller.abort(), 12000) : null;

    const p = fetch(url, controller ? { signal: controller.signal } : undefined)
      .then(async (r) => {
        if (!r.ok) return null;
        const ct = r.headers.get('content-type') || '';
        if (ct.includes('text/html')) return null;
        const buf = await r.arrayBuffer();
        if (buf.byteLength < 2000) return null;
        rawBytesCacheRef.current.set(relPath, buf);
        return buf;
      })
      .catch(() => null)
      .finally(() => {
        if (timeoutId !== null) window.clearTimeout(timeoutId);
        inflightFetchRef.current.delete(relPath);
      });

    inflightFetchRef.current.set(relPath, p);
    return p;
  };

  const getNextClipToPreload = (relPath: string): string | null => {
    if (relPath === SYSTEM_AUDIO.intro.filename) {
      return SYSTEM_AUDIO.ready.filename;
    }
    if (relPath === SYSTEM_AUDIO.ready.filename) {
      return LESSON_SLIDES[0]?.cues[0]?.audio || null;
    }
    if (relPath === SYSTEM_AUDIO.praise.filename) {
      const nextIdx = Math.min(slideIndexRef.current + 1, LESSON_SLIDES.length - 1);
      return LESSON_SLIDES[nextIdx]?.cues[0]?.audio || null;
    }
    if (relPath === SYSTEM_AUDIO.check.filename) {
      const curSlide = LESSON_SLIDES[slideIndexRef.current];
      return SYSTEM_AUDIO.praise.filename || curSlide?.audioSimple || null;
    }
    const curSlide = LESSON_SLIDES[slideIndexRef.current];
    if (!curSlide) return null;
    const cueIdx = curSlide.cues.findIndex((c) => c.audio === relPath);
    if (cueIdx !== -1) {
      if (cueIdx < curSlide.cues.length - 1) {
        return curSlide.cues[cueIdx + 1].audio;
      }
      return SYSTEM_AUDIO.check.filename;
    }
    if (relPath === curSlide.audioSimple) {
      return SYSTEM_AUDIO.checkAfterSimple.filename;
    }
    return null;
  };

  // Preload ONLY ONE upcoming clip quietly in the background after playback has started
  const scheduleSinglePrefetch = (currentRel: string) => {
    if (prefetchTimerRef.current !== null) {
      window.clearTimeout(prefetchTimerRef.current);
      prefetchTimerRef.current = null;
    }
    const nextRel = getNextClipToPreload(currentRel);
    if (!nextRel || decodedCacheRef.current.has(nextRel)) return;

    prefetchTimerRef.current = window.setTimeout(async () => {
      const bytes = await fetchAudioBytes(nextRel);
      if (!bytes) return;
      const ctx = audioCtxRef.current;
      if (ctx && ctx.state === 'running' && !decodedCacheRef.current.has(nextRel)) {
        try {
          const decoded = await ctx.decodeAudioData(bytes.slice(0));
          decodedCacheRef.current.set(nextRel, decoded);
        } catch {
          // ignore decode error during prefetch; HTML streaming still handles it cleanly
        }
      }
    }, 350);
  };

  useEffect(() => {
    // Only warm up the very first welcome audio on onboarding mount so sockets stay completely free
    if (phaseRef.current === 'onboarding') {
      void fetchAudioBytes(SYSTEM_AUDIO.intro.filename);
    }
  }, []);

  const unlockAudioContext = (primeHtml = false): AudioContext | null => {
    const ctx = getUnlockedAudioContext();
    if (ctx) {
      audioCtxRef.current = ctx;
    }
    if (!htmlPlayerRef.current) {
      htmlPlayerRef.current = getSharedHtmlAudio(primeHtml);
    } else if (primeHtml) {
      getSharedHtmlAudio(true);
    }
    return ctx;
  };

  const stopActivePlayback = (preserveOffset = false) => {
    playTokenRef.current += 1;
    clearLoadingWatchdog();
    if (prefetchTimerRef.current !== null) {
      window.clearTimeout(prefetchTimerRef.current);
      prefetchTimerRef.current = null;
    }
    if (tickTimerRef.current !== null) {
      window.clearInterval(tickTimerRef.current);
      tickTimerRef.current = null;
    }

    if (sourceNodeRef.current) {
      const node = sourceNodeRef.current;
      sourceNodeRef.current = null;
      node.onended = null;
      if (preserveOffset && audioCtxRef.current && activeDurationRef.current > 0) {
        const elapsed =
          (audioCtxRef.current.currentTime - startedCtxTimeRef.current) * playbackRateRef.current +
          startOffsetRef.current;
        pausedOffsetRef.current = Math.min(Math.max(0, elapsed), activeDurationRef.current);
      } else if (!preserveOffset) {
        pausedOffsetRef.current = 0;
      }
      try {
        node.stop();
      } catch {
        // already stopped
      }
    }

    if (htmlPlayerRef.current) {
      const audio = htmlPlayerRef.current;
      audio.onended = null;
      audio.ontimeupdate = null;
      audio.onerror = null;
      audio.onplaying = null;
      audio.oncanplay = null;
      audio.onloadedmetadata = null;
      if (preserveOffset && !Number.isNaN(audio.currentTime) && audio.currentTime > 0) {
        pausedOffsetRef.current = audio.currentTime;
      } else if (!preserveOffset) {
        pausedOffsetRef.current = 0;
      }
      audio.pause();
    }

    setIsPlaying(false);
    setIsLoadingClip(false);
  };

  const handleClipEnded = () => {
    clearLoadingWatchdog();
    if (tickTimerRef.current !== null) {
      window.clearInterval(tickTimerRef.current);
      tickTimerRef.current = null;
    }
    sourceNodeRef.current = null;
    pausedOffsetRef.current = 0;

    if (activeChannelRef.current === 'lesson') {
      const curSlide = LESSON_SLIDES[slideIndexRef.current];
      const curMode = modeRef.current;
      const curCueIdx = activeCueIndexRef.current;

      if (curMode === 'main' && curSlide && curCueIdx < curSlide.cues.length - 1) {
        const nextCueIdx = curCueIdx + 1;
        activeCueIndexRef.current = nextCueIdx;
        setActiveCueIndex(nextCueIdx);
        setClipProgressPct(0);
        setCurrentTimeSec(0);
        setDurationSec(0);
        void startClip(curSlide.cues[nextCueIdx].audio, 'lesson', 'none', false);
        return;
      }

      setIsPlaying(false);
      setClipProgressPct(100);

      if (curMode === 'simple') {
        setPhase('checking-after-simple');
        void startClip(SYSTEM_AUDIO.checkAfterSimple.filename, 'system', 'none', false);
      } else {
        setPhase('checking');
        void startClip(SYSTEM_AUDIO.check.filename, 'system', 'none', false);
      }
      return;
    }

    setIsPlaying(false);
    const action = systemNextActionRef.current;
    systemNextActionRef.current = 'none';

    if (action === 'start-slide-1') {
      const firstSlide = LESSON_SLIDES[0];
      slideIndexRef.current = 0;
      activeCueIndexRef.current = 0;
      modeRef.current = 'main';
      onChangeSlideIndex(0);
      setPhase('teaching');
      setMode('main');
      setActiveCueIndex(0);
      setClipProgressPct(0);
      setCurrentTimeSec(0);
      setDurationSec(0);
      setQuizAnswer(null);
      lastScrolledSpotRef.current = null;
      if (firstSlide.cues[0]) {
        void startClip(firstSlide.cues[0].audio, 'lesson', 'none', false);
      }
    } else if (action === 'next-slide') {
      const nextIdx = Math.min(slideIndexRef.current + 1, LESSON_SLIDES.length - 1);
      const nextSlide = LESSON_SLIDES[nextIdx];
      slideIndexRef.current = nextIdx;
      activeCueIndexRef.current = 0;
      modeRef.current = 'main';
      onChangeSlideIndex(nextIdx);
      setPhase('teaching');
      setMode('main');
      setActiveCueIndex(0);
      setClipProgressPct(0);
      setCurrentTimeSec(0);
      setDurationSec(0);
      setQuizAnswer(null);
      lastScrolledSpotRef.current = null;
      if (nextSlide.cues[0]) {
        void startClip(nextSlide.cues[0].audio, 'lesson', 'none', false);
      }
    }
  };

  const playWithWebAudio = (
    audioBuf: AudioBuffer,
    ctx: AudioContext,
    relPath: string,
    offsetSec: number,
    channel: ChannelKind,
    token: number
  ) => {
    clearLoadingWatchdog();
    setIsLoadingClip(false);

    const safeOffset = Math.min(Math.max(0, offsetSec), Math.max(0, audioBuf.duration - 0.05));
    const source = ctx.createBufferSource();
    source.buffer = audioBuf;
    source.playbackRate.value = playbackRateRef.current;
    source.connect(ctx.destination);

    sourceNodeRef.current = source;
    activeDurationRef.current = audioBuf.duration;
    startOffsetRef.current = safeOffset;
    startedCtxTimeRef.current = ctx.currentTime;

    if (channel === 'lesson') {
      setDurationSec(audioBuf.duration);
      setCurrentTimeSec(safeOffset);
      setClipProgressPct((safeOffset / audioBuf.duration) * 100);
    }

    source.onended = () => {
      if (playTokenRef.current !== token) return;
      handleClipEnded();
    };

    source.start(0, safeOffset);
    setIsPlaying(true);
    setAudioStatusMsg('');
    scheduleSinglePrefetch(relPath);

    if (channel === 'lesson') {
      tickTimerRef.current = window.setInterval(() => {
        if (playTokenRef.current !== token || !audioCtxRef.current) return;
        const elapsed =
          (audioCtxRef.current.currentTime - startedCtxTimeRef.current) * playbackRateRef.current +
          startOffsetRef.current;
        const clamped = Math.min(elapsed, audioBuf.duration);
        setCurrentTimeSec(clamped);
        setClipProgressPct((clamped / audioBuf.duration) * 100);
      }, 150);
    }
  };

  const tryWebAudioFallback = async (
    relPath: string,
    offsetSec: number,
    channel: ChannelKind,
    token: number
  ): Promise<boolean> => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state !== 'running') return false;
    const bytes = await fetchAudioBytes(relPath);
    if (playTokenRef.current !== token || !bytes) return false;
    try {
      const audioBuf = await ctx.decodeAudioData(bytes.slice(0));
      decodedCacheRef.current.set(relPath, audioBuf);
      if (playTokenRef.current !== token) return false;
      playWithWebAudio(audioBuf, ctx, relPath, offsetSec, channel, token);
      return true;
    } catch {
      return false;
    }
  };

  const playWithHtmlStream = (
    relPath: string,
    offsetSec: number,
    channel: ChannelKind,
    token: number
  ) => {
    const audio = htmlPlayerRef.current || getSharedHtmlAudio(false) || new Audio();
    htmlPlayerRef.current = audio;
    audio.preload = 'auto';

    setIsLoadingClip(true);
    clearLoadingWatchdog();
    loadingWatchdogRef.current = window.setTimeout(async () => {
      if (playTokenRef.current !== token) return;
      // Streaming stalled > 6s: try Web Audio fallback once, otherwise unlock UI cleanly
      const recovered = await tryWebAudioFallback(relPath, offsetSec, channel, token);
      if (!recovered && playTokenRef.current === token) {
        setIsLoadingClip(false);
        setIsPlaying(false);
        setAudioStatusMsg('Mtandao umechelewesha sauti hii. Bonyeza Play Sasa kujaribu tena.');
      }
    }, 6000);

    audio.onplaying = () => {
      if (playTokenRef.current !== token) return;
      clearLoadingWatchdog();
      markHtmlAudioUnlocked();
      setIsLoadingClip(false);
      setIsPlaying(true);
      setAudioStatusMsg('');
      scheduleSinglePrefetch(relPath);
    };

    audio.oncanplay = () => {
      if (playTokenRef.current !== token) return;
      setIsLoadingClip(false);
    };

    audio.onended = () => {
      if (playTokenRef.current === token) handleClipEnded();
    };

    audio.ontimeupdate = () => {
      if (playTokenRef.current !== token) return;
      if (!audio.duration || Number.isNaN(audio.duration)) return;
      activeDurationRef.current = audio.duration;
      if (channel === 'lesson') {
        setCurrentTimeSec(audio.currentTime);
        setDurationSec(audio.duration);
        setClipProgressPct((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.onerror = async () => {
      if (playTokenRef.current !== token) return;
      clearLoadingWatchdog();
      const recovered = await tryWebAudioFallback(relPath, offsetSec, channel, token);
      if (!recovered && playTokenRef.current === token) {
        setIsPlaying(false);
        setIsLoadingClip(false);
        setAudioStatusMsg('Bonyeza Play Sasa ili kuanza sauti ya Mr. Michael.');
      }
    };

    const url = resolveAsset(relPath);
    if (audio.getAttribute('data-rel') !== relPath || !audio.src || audio.src.startsWith('data:')) {
      audio.src = url;
      audio.setAttribute('data-rel', relPath);
    } else if (audio.error) {
      audio.load();
    }

    const applyOffset = () => {
      if (playTokenRef.current !== token) return;
      if (offsetSec > 0 && !Number.isNaN(audio.duration)) {
        audio.currentTime = Math.min(offsetSec, Math.max(0, audio.duration - 0.1));
      } else if (offsetSec === 0) {
        try {
          audio.currentTime = 0;
        } catch {
          // ignore before metadata
        }
      }
    };

    if (audio.readyState >= 1) {
      applyOffset();
    } else {
      audio.onloadedmetadata = applyOffset;
    }

    audio.playbackRate = playbackRateRef.current;
    audio
      .play()
      .then(() => {
        if (playTokenRef.current === token) {
          clearLoadingWatchdog();
          markHtmlAudioUnlocked();
          setIsPlaying(true);
          setIsLoadingClip(false);
          setAudioStatusMsg('');
          scheduleSinglePrefetch(relPath);
        }
      })
      .catch(async () => {
        if (playTokenRef.current !== token) return;
        const recovered = await tryWebAudioFallback(relPath, offsetSec, channel, token);
        if (!recovered && playTokenRef.current === token) {
          clearLoadingWatchdog();
          setIsPlaying(false);
          setIsLoadingClip(false);
          setAudioStatusMsg('Bonyeza Play Sasa ili kuanza sauti ya Mr. Michael.');
        }
      });
  };

  const startClip = async (
    relPath: string,
    channel: ChannelKind,
    afterAction: SystemAfterAction = 'none',
    resumeIfSame = false,
    explicitOffsetSec?: number
  ) => {
    if (!relPath) return;
    const isSameClip =
      resumeIfSame && currentRelRef.current === relPath && pausedOffsetRef.current > 0;
    const offsetSec =
      explicitOffsetSec !== undefined ? explicitOffsetSec : isSameClip ? pausedOffsetRef.current : 0;

    stopActivePlayback(false);
    const token = ++playTokenRef.current;
    activeChannelRef.current = channel;
    systemNextActionRef.current = afterAction;
    currentRelRef.current = relPath;
    setAudioStatusMsg('');
    setHasStartedAudioOnce(true);

    // Check if this clip was already pre-decoded in memory for 0ms gapless playback
    const cachedBuf = decodedCacheRef.current.get(relPath);
    const ctx = audioCtxRef.current;
    if (cachedBuf && ctx && ctx.state === 'running') {
      playWithWebAudio(cachedBuf, ctx, relPath, offsetSec, channel, token);
      return;
    }

    // If raw bytes were already cached (e.g. welcome audio) and Web Audio is running, decode quickly
    const rawBytes = rawBytesCacheRef.current.get(relPath);
    if (rawBytes && ctx && ctx.state === 'running') {
      try {
        const audioBuf = await ctx.decodeAudioData(rawBytes.slice(0));
        decodedCacheRef.current.set(relPath, audioBuf);
        if (playTokenRef.current !== token) return;
        playWithWebAudio(audioBuf, ctx, relPath, offsetSec, channel, token);
        return;
      } catch {
        // fall through to streaming HTMLAudio
      }
    }

    // Otherwise stream immediately via pre-unlocked HTMLAudio (<150ms, never blocks on full download)
    playWithHtmlStream(relPath, offsetSec, channel, token);
  };

  // Update playback rate smoothly even mid-playback
  useEffect(() => {
    if (htmlPlayerRef.current) {
      htmlPlayerRef.current.playbackRate = playbackRate;
    }
    const node = sourceNodeRef.current;
    const ctx = audioCtxRef.current;
    if (node && ctx && isPlaying) {
      // Re-anchor current offset before changing rate so progress clock stays accurate
      const currentPos =
        (ctx.currentTime - startedCtxTimeRef.current) * node.playbackRate.value +
        startOffsetRef.current;
      startOffsetRef.current = currentPos;
      startedCtxTimeRef.current = ctx.currentTime;
      node.playbackRate.value = playbackRate;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playbackRate]);

  // Sync external navigation (e.g., clicking "Msikilize Mr. Michael" in Maktaba or "Miradi" in Header)
  useEffect(() => {
    const slideChanged = prevSlideIndexRef.current !== currentSlideIndex;
    const requestTriggered = playRequestKey > 0 && handledPlayKeyRef.current !== playRequestKey;
    prevSlideIndexRef.current = currentSlideIndex;
    if (requestTriggered) {
      handledPlayKeyRef.current = playRequestKey;
      onPlayRequestConsumed?.();
    }

    if (!slideChanged && !requestTriggered) return;

    const target = LESSON_SLIDES[currentSlideIndex];
    if (!target) return;

    slideIndexRef.current = currentSlideIndex;
    activeCueIndexRef.current = 0;
    modeRef.current = 'main';
    setMode('main');
    setActiveCueIndex(0);
    setClipProgressPct(0);
    setCurrentTimeSec(0);
    setDurationSec(0);
    setQuizAnswer(null);
    lastScrolledSpotRef.current = null;

    if (requestTriggered) {
      unlockAudioContext();
      if (phaseRef.current === 'onboarding' && !studentName) {
        onSaveStudentName('Rafiki');
      }
      setPhase('teaching');
      if (target.cues[0]) {
        void startClip(target.cues[0].audio, 'lesson', 'none', false);
      }
    } else if (phaseRef.current !== 'onboarding') {
      setPhase('teaching');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlideIndex, playRequestKey]);

  // Cleanup active playback on unmount (keep shared AudioContext alive across tab switches)
  useEffect(() => {
    return () => {
      stopActivePlayback(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentLessonRel =
    mode === 'simple'
      ? slide.audioSimple
      : slide.cues[activeCueIndex]?.audio || slide.cues[0]?.audio || '';

  const handleTogglePlay = () => {
    unlockAudioContext();
    const curPhase = phaseRef.current;

    if (curPhase === 'onboarding') {
      if (isPlaying) stopActivePlayback(true);
      else void startClip(SYSTEM_AUDIO.intro.filename, 'system', 'none', true);
      return;
    }

    if (curPhase === 'contact-michael') {
      if (isPlaying) {
        stopActivePlayback(true);
      } else {
        const hasNext = currentSlideIndex < LESSON_SLIDES.length - 1;
        void startClip(SYSTEM_AUDIO.contactMichael.filename, 'system', hasNext ? 'next-slide' : 'none', true);
      }
      return;
    }

    if (curPhase === 'checking') {
      if (isPlaying) stopActivePlayback(true);
      else void startClip(SYSTEM_AUDIO.check.filename, 'system', 'none', false);
      return;
    }

    if (curPhase === 'checking-after-simple') {
      if (isPlaying) stopActivePlayback(true);
      else void startClip(SYSTEM_AUDIO.checkAfterSimple.filename, 'system', 'none', false);
      return;
    }

    if (isPlaying) {
      stopActivePlayback(true);
      return;
    }

    setPhase('teaching');
    void startClip(currentLessonRel, 'lesson', 'none', true);
  };

  const handleSeekPct = (pct: number) => {
    setClipProgressPct(pct);
    const dur = durationSec || activeDurationRef.current;
    if (!dur) return;
    const newSec = (pct / 100) * dur;
    setCurrentTimeSec(newSec);
    if (isPlaying && currentRelRef.current) {
      unlockAudioContext();
      void startClip(currentRelRef.current, activeChannelRef.current, systemNextActionRef.current, false, newSec);
    } else {
      pausedOffsetRef.current = newSec;
      if (htmlPlayerRef.current && !Number.isNaN(htmlPlayerRef.current.duration)) {
        htmlPlayerRef.current.currentTime = newSec;
      }
    }
  };

  const handleStartWithStudentName = (e: React.FormEvent) => {
    e.preventDefault();
    unlockAudioContext();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    onSaveStudentName(cleaned);
    setPhase('readying');
    void startClip(SYSTEM_AUDIO.ready.filename, 'system', 'start-slide-1', false);
  };

  const handleSelectSlide = (idx: number, autoPlay = true) => {
    unlockAudioContext();
    const target = LESSON_SLIDES[idx];
    slideIndexRef.current = idx;
    activeCueIndexRef.current = 0;
    modeRef.current = 'main';
    onChangeSlideIndex(idx);
    setPhase('teaching');
    setMode('main');
    setActiveCueIndex(0);
    setClipProgressPct(0);
    setCurrentTimeSec(0);
    setDurationSec(0);
    setQuizAnswer(null);
    lastScrolledSpotRef.current = null;
    if (autoPlay && target.cues[0]) {
      void startClip(target.cues[0].audio, 'lesson', 'none', false);
    } else {
      stopActivePlayback(false);
    }
  };

  const handleUnderstood = () => {
    unlockAudioContext();
    onMarkSlideComplete(slide.id);
    if (currentSlideIndex < LESSON_SLIDES.length - 1) {
      setPhase('readying');
      void startClip(SYSTEM_AUDIO.praise.filename, 'system', 'next-slide', false);
    } else {
      setPhase('teaching');
      void startClip(SYSTEM_AUDIO.praise.filename, 'system', 'none', false);
    }
  };

  const handleNotUnderstood = () => {
    unlockAudioContext();
    modeRef.current = 'simple';
    setMode('simple');
    setPhase('teaching');
    setClipProgressPct(0);
    setCurrentTimeSec(0);
    setDurationSec(0);
    void startClip(slide.audioSimple, 'lesson', 'none', false);
  };

  const handleStillNotUnderstood = () => {
    unlockAudioContext();
    setPhase('contact-michael');
    const hasNext = currentSlideIndex < LESSON_SLIDES.length - 1;
    void startClip(SYSTEM_AUDIO.contactMichael.filename, 'system', hasNext ? 'next-slide' : 'none', false);
  };

  const handleAdvanceAfterContact = () => {
    stopActivePlayback(false);
    systemNextActionRef.current = 'none';
    if (currentSlideIndex < LESSON_SLIDES.length - 1) {
      handleSelectSlide(currentSlideIndex + 1, true);
    } else {
      setPhase('teaching');
      setMode('main');
    }
  };

  const handleJumpToCue = (targetId: string) => {
    unlockAudioContext();
    const idx = slide.cues.findIndex((c) => c.targetId === targetId);
    if (idx === -1) return;
    modeRef.current = 'main';
    activeCueIndexRef.current = idx;
    setMode('main');
    setPhase('teaching');
    setActiveCueIndex(idx);
    setClipProgressPct(0);
    setCurrentTimeSec(0);
    setDurationSec(0);
    void startClip(slide.cues[idx].audio, 'lesson', 'none', false);
  };

  const fmtTime = (s: number) => {
    if (!s || Number.isNaN(s)) return '0:00';
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (phase === 'onboarding') {
    return (
      <section className="py-8 md:py-12">
        <div className="wb-card p-6 md:p-10 bg-[var(--surface)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-hand text-2xl text-[var(--coral)] block">
                Karibu Darasani — UDOM &amp; DAMIC Global Services
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.12]">
                Safari ya Data Analyst na Mr. Michael Jibulika
              </h1>
              <p className="text-base md:text-lg text-[var(--muted)] max-w-2xl">
                Jifunze uchambuzi wa data kuanzia mwanzo hadi kiwango cha kimataifa kwa michoro ya
                ubaoni inayojieleza kila kitu, mifano halisi ya Kitanzania, na mwalimu anayekufundisha
                kwa sauti hatua kwa hatua bila kukuruka.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white font-bold text-sm shadow-[3px_3px_0_var(--fg)] hover:translate-y-[-1px] transition-transform cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>
                    {isLoadingClip
                      ? 'Inapakia Sauti...'
                      : isPlaying
                      ? 'Simamisha Sauti ya Utambulisho'
                      : 'Play · Sikiliza Utambulisho wa Mr. Michael'}
                  </span>
                </button>
              </div>

              {audioStatusMsg && (
                <div className="flex flex-wrap items-center gap-3 p-3 rounded-xl border-2 border-[var(--coral)] bg-[var(--coral-soft)]/50">
                  <span className="text-xs font-bold text-[var(--coral)]">{audioStatusMsg}</span>
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-[var(--fg)] bg-[var(--teal)] text-white text-xs font-bold cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Play Sasa
                  </button>
                </div>
              )}

              <div className="pt-2 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="font-bold text-[var(--fg)]">Mwalimu</div>
                  <div className="text-[var(--muted)]">Mr. Michael Jibulika</div>
                </div>
                <div>
                  <div className="font-bold text-[var(--fg)]">Taaluma</div>
                  <div className="text-[var(--muted)]">BSc. Mathematics &amp; Statistics, UDOM</div>
                </div>
                <div>
                  <div className="font-bold text-[var(--fg)]">Muundo</div>
                  <div className="text-[var(--muted)]">Masomo 14 + Notes za PowerPoint</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleStartWithStudentName}
                className="p-6 rounded-2xl border-2 border-[var(--fg)] bg-[var(--surface-alt)] space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl border-2 border-[var(--fg)] bg-[var(--gold-soft)] grid place-items-center">
                    <GraduationCap className="w-5 h-5 text-[var(--gold)]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold leading-tight">Kabla Hatujaanza Somo</h2>
                    <p className="text-xs text-[var(--muted)]">
                      Mr. Michael anapenda kukutaja kwa jina ili tushirikiane live darasani
                    </p>
                  </div>
                </div>

                <div>
                  <label htmlFor="student-name" className="block text-sm font-bold mb-1.5">
                    Jina lako ni nani, rafiki yangu?
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Mfano: Asha, Kelvin, Neema..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] text-[var(--fg)] font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--gold)] text-[#111] font-extrabold text-sm shadow-[3px_3px_0_var(--fg)] hover:translate-y-[-1px] transition-transform cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Niko Tayari — Play Somo la Kwanza</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <p className="text-xs text-[var(--muted)]">
                  Ukibonyeza hapa, Mr. Michael ataanza kuzungumza moja kwa moja na kukuonyesha kila kipengele ubaoni.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6 md:py-8 space-y-5">
      <div className="wb-card p-4 md:p-5 bg-[var(--surface)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal-soft)] grid place-items-center shrink-0">
              {isPlaying ? (
                <div className="flex items-end gap-1 h-5">
                  <span className="w-1 h-4 bg-[var(--teal)] rounded-full eq-bar" />
                  <span className="w-1 h-5 bg-[var(--teal)] rounded-full eq-bar" style={{ animationDelay: '0.15s' }} />
                  <span className="w-1 h-3 bg-[var(--teal)] rounded-full eq-bar" style={{ animationDelay: '0.3s' }} />
                  <span className="w-1 h-5 bg-[var(--teal)] rounded-full eq-bar" style={{ animationDelay: '0.45s' }} />
                </div>
              ) : (
                <Volume2 className="w-6 h-6 text-[var(--teal)]" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-[var(--muted)]">
                <span className="font-bold text-[var(--teal)]">Mr. Michael Jibulika (UDOM)</span>
                <span aria-hidden="true">·</span>
                <span>Mwanafunzi: <b className="text-[var(--fg)]">{studentName}</b></span>
                <button
                  type="button"
                  onClick={() => {
                    stopActivePlayback(false);
                    setPhase('onboarding');
                  }}
                  className="underline hover:text-[var(--teal)] cursor-pointer"
                >
                  Badili jina
                </button>
              </div>
              <h2 className="text-lg md:text-xl font-extrabold leading-snug mt-0.5">
                {phase === 'readying'
                  ? `Karibu sana ${studentName}, Mr. Michael anaongea...`
                  : `${slide.order}. ${slide.shortTitle}`}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white text-xs md:text-sm font-extrabold shadow-[3px_3px_0_var(--fg)] hover:translate-y-[-1px] transition-transform cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
              <span>
                {isLoadingClip
                  ? 'Inapakia...'
                  : isPlaying
                  ? 'Simamisha Sauti'
                  : hasStartedAudioOnce
                  ? 'Play · Endelea'
                  : 'Play · Sikiliza Somo'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudioContext();
                if (mode === 'simple') {
                  setPhase('teaching');
                  setClipProgressPct(0);
                  void startClip(slide.audioSimple, 'lesson', 'none', false);
                } else {
                  activeCueIndexRef.current = 0;
                  setActiveCueIndex(0);
                  setPhase('teaching');
                  setClipProgressPct(0);
                  if (slide.cues[0]) {
                    void startClip(slide.cues[0].audio, 'lesson', 'none', false);
                  }
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] text-xs font-bold cursor-pointer whitespace-nowrap"
              title="Rudia somo hili tangu mwanzo"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Rudia
            </button>

            <button
              type="button"
              onClick={() => setPlaybackRate((r) => (r === 1 ? 1.15 : 1))}
              className="px-3 py-2.5 rounded-xl border-2 border-[var(--line)] bg-[var(--surface-alt)] text-xs font-mono-code font-bold cursor-pointer"
              title="Badili kasi ya sauti"
            >
              {playbackRate}x
            </button>

            <button
              type="button"
              onClick={onDownloadNotes}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--gold-soft)] text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" /> Notes (.pptx)
            </button>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[var(--line)] space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="font-mono-code text-xs text-[var(--muted)] w-10">{fmtTime(currentTimeSec)}</span>
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={clipProgressPct}
              aria-label="Maendeleo ya kipengele kinachofundishwa"
              onChange={(e) => handleSeekPct(Number(e.target.value))}
              className="w-full accent-[var(--teal)] cursor-pointer"
            />
            <span className="font-mono-code text-xs text-[var(--muted)] w-10 text-right">{fmtTime(durationSec)}</span>
          </div>

          {mode === 'main' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {slide.cues.map((c, idx) => {
                const isCurCue = phase === 'teaching' && idx === activeCueIndex;
                const isDoneCue = phase !== 'teaching' || idx < activeCueIndex;
                return (
                  <button
                    key={c.targetId}
                    type="button"
                    onClick={() => handleJumpToCue(c.targetId)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-bold transition-colors cursor-pointer ${
                      isCurCue
                        ? 'border-[var(--coral)] bg-[var(--coral-soft)] text-[var(--coral)]'
                        : isDoneCue
                        ? 'border-[var(--teal)] bg-[var(--teal-soft)]/60 text-[var(--teal)]'
                        : 'border-[var(--line)] bg-[var(--surface-alt)] text-[var(--muted)] hover:border-[var(--fg)]'
                    }`}
                  >
                    {idx + 1}. {c.label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              {activeCue ? (
                <span className="font-semibold text-[var(--coral)]">
                  Kipengele {activeCueIndex + 1}/{slide.cues.length} · Angalia ubaoni → <b>{activeCue.label}</b> ({activeCue.hint})
                </span>
              ) : (
                <span className="text-[var(--muted)]">
                  {studentName}, bonyeza kisanduku chochote ubaoni au kitufe cha <b>Play</b> kumsikiliza Mr. Michael.
                </span>
              )}
            </div>
            <span className="font-mono-code text-[var(--muted)]">
              Somo {Math.round(overallSlidePct)}% · Umekamilisha {completedSlides.length}/{LESSON_SLIDES.length}
            </span>
          </div>

          {(!hasStartedAudioOnce || audioStatusMsg) && !isPlaying && !isLoadingClip && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border-2 border-[var(--coral)] bg-[var(--coral-soft)]/35">
              <span className="text-xs font-bold text-[var(--fg)]">
                {audioStatusMsg ||
                  `Karibu ${studentName}! Bonyeza Play hapa kulia ili sauti ya Mr. Michael ianze kuzungumza live.`}
              </span>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border-2 border-[var(--fg)] bg-[var(--teal)] text-white text-xs font-extrabold shadow-[2px_2px_0_var(--fg)] cursor-pointer shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Sasa</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {LESSON_SLIDES.map((s, idx) => {
          const isCur = idx === currentSlideIndex;
          const isDone = completedSlides.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectSlide(idx, true)}
              className={`shrink-0 px-3 py-1.5 rounded-lg border-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                isCur
                  ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--surface)]'
                  : isDone
                  ? 'border-[var(--teal)] bg-[var(--teal-soft)] text-[var(--teal)]'
                  : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--fg)]'
              }`}
            >
              {s.order}. {s.shortTitle} {isDone ? '✓' : ''}
            </button>
          );
        })}
      </div>

      {mode === 'simple' && phase !== 'contact-michael' && (
        <div className="wb-card p-5 bg-[var(--gold-soft)]/55 border-[var(--gold)]">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-6 h-6 text-[var(--gold)] shrink-0 mt-0.5" />
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wide text-[var(--gold)]">
                Maelezo Mepesi Kwa {studentName} · Mfano wa Kila Siku
              </div>
              <h3 className="text-lg font-extrabold">{slide.simpleAnalogyTitle}</h3>
              <ul className="space-y-1.5 text-sm">
                {slide.simpleAnalogyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="font-bold text-[var(--teal)]">→</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  unlockAudioContext();
                  modeRef.current = 'main';
                  activeCueIndexRef.current = 0;
                  setMode('main');
                  setActiveCueIndex(0);
                  setPhase('teaching');
                  setClipProgressPct(0);
                  if (slide.cues[0]) {
                    void startClip(slide.cues[0].audio, 'lesson', 'none', false);
                  }
                }}
                className="mt-2 text-xs font-bold underline text-[var(--fg)] cursor-pointer"
              >
                Rudi kwenye somo kamili la ubaoni
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'contact-michael' && (
        <div
          role="region"
          aria-live="assertive"
          className="wb-card p-6 border-2 border-[var(--coral)] bg-[var(--coral-soft)]/45 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--coral)]">
                Msaada wa Moja kwa Moja · Mr. Michael Jibulika
              </span>
              <h3 className="text-xl font-extrabold">
                {studentName}, mtafute Michael aweze kukuelezea kwa undani hadharani!
              </h3>
              <p className="text-sm text-[var(--muted)]">
                Usiache somo likushinde rafiki yangu. Wasiliana moja kwa moja na Mr. Michael Jibulika (UDOM / DAMIC Global Services) akufafanulie ana kwa ana au WhatsApp, kisha endelea na somo linalofuata.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAdvanceAfterContact}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white font-bold text-sm shadow-[3px_3px_0_var(--fg)] shrink-0 cursor-pointer"
            >
              <span>
                {currentSlideIndex < LESSON_SLIDES.length - 1
                  ? 'Endelea Sehemu Nyingine'
                  : 'Kamilisha Kozi'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <a
              href="tel:+255774303294"
              className="flex items-center gap-3 p-3.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] hover:border-[var(--teal)] transition-colors"
            >
              <Phone className="w-5 h-5 text-[var(--teal)] shrink-0" />
              <div>
                <div className="text-xs font-bold text-[var(--muted)]">Simu / WhatsApp</div>
                <div className="text-sm font-extrabold font-mono-code">+255 774 303 294</div>
              </div>
            </a>
            <a
              href="mailto:jibulikamichael@gmail.com"
              className="flex items-center gap-3 p-3.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] hover:border-[var(--teal)] transition-colors"
            >
              <Mail className="w-5 h-5 text-[var(--coral)] shrink-0" />
              <div>
                <div className="text-xs font-bold text-[var(--muted)]">Barua Pepe (Email)</div>
                <div className="text-sm font-extrabold font-mono-code">jibulikamichael@gmail.com</div>
              </div>
            </a>
          </div>
        </div>
      )}

      <div className="wb-card p-5 md:p-7 bg-[var(--surface)] space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--line)] pb-4">
          <div>
            <span className="font-hand text-2xl text-[var(--teal)] block">{slide.tag}</span>
            <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mt-0.5">{slide.title}</h2>
            <p className="text-sm md:text-base text-[var(--muted)] mt-1.5 max-w-3xl">{slide.subtitle}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={currentSlideIndex === 0}
              onClick={() => handleSelectSlide(currentSlideIndex - 1, true)}
              className="p-2.5 rounded-xl border-2 border-[var(--line)] bg-[var(--surface-alt)] disabled:opacity-40 cursor-pointer"
              aria-label="Somo lililopita"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={currentSlideIndex === LESSON_SLIDES.length - 1}
              onClick={() => handleSelectSlide(currentSlideIndex + 1, true)}
              className="p-2.5 rounded-xl border-2 border-[var(--line)] bg-[var(--surface-alt)] disabled:opacity-40 cursor-pointer"
              aria-label="Somo linalofuata"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <WhiteboardSlide
          slideId={slide.id}
          activeCueId={activeCueId}
          onSelectCue={handleJumpToCue}
          cues={slide.cues}
        />

        {slide.quickQuiz && (
          <div className="p-4 rounded-xl border-2 border-[var(--blue)] bg-[var(--blue-soft)]/30 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--blue)]">
              <Sparkles className="w-4 h-4" />
              <span>Jaribu Haraka, {studentName}</span>
            </div>
            <p className="text-sm font-bold">{slide.quickQuiz.question}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {slide.quickQuiz.options.map((opt, idx) => {
                const picked = quizAnswer === idx;
                const isRight = idx === slide.quickQuiz?.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setQuizAnswer(idx)}
                    className={`p-2.5 rounded-lg border text-left text-xs font-semibold cursor-pointer transition-colors ${
                      picked
                        ? isRight
                          ? 'border-[var(--teal)] bg-[var(--teal-soft)] text-[var(--fg)]'
                          : 'border-[var(--coral)] bg-[var(--coral-soft)] text-[var(--fg)]'
                        : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--fg)]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {quizAnswer !== null && (
              <p className={`text-xs font-bold ${quizAnswer === slide.quickQuiz.correctIndex ? 'text-[var(--teal)]' : 'text-[var(--coral)]'}`}>
                {quizAnswer === slide.quickQuiz.correctIndex ? `Safi sana ${studentName}! ` : `Jaribu tena ${studentName}: `}
                {slide.quickQuiz.explanation}
              </p>
            )}
          </div>
        )}

        <div
          className={`p-5 rounded-2xl border-2 transition-all ${
            phase === 'checking' || phase === 'checking-after-simple'
              ? 'border-[var(--coral)] bg-[var(--coral-soft)]/45 shadow-[4px_4px_0_var(--fg)]'
              : 'border-[var(--line)] bg-[var(--surface-alt)]'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--teal)]">
                <UserCheck className="w-4 h-4" />
                <span>
                  {phase === 'checking-after-simple'
                    ? `Ukaguzi Baada ya Mfano Mwepesi · ${studentName}`
                    : `Ukaguzi wa Uelewa · ${studentName}`}
                </span>
              </div>
              <h3 className="text-base md:text-lg font-extrabold">
                {phase === 'checking-after-simple'
                  ? `${studentName}, baada ya maelezo mepesi na mifano ya kila siku, je sasa umeelewa vizuri?`
                  : `${studentName}, ${slide.checkQuestion.charAt(0).toLowerCase() + slide.checkQuestion.slice(1)}`}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {phase === 'checking-after-simple' ? (
                <button
                  type="button"
                  onClick={handleStillNotUnderstood}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] text-[var(--coral)] font-bold text-xs md:text-sm hover:bg-[var(--coral-soft)] cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Bado Sijaelewa — Nataka Ufafanuzi Zaidi</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNotUnderstood}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] text-[var(--coral)] font-bold text-xs md:text-sm hover:bg-[var(--coral-soft)] cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Sijaelewa — Nielezee Rahisi Zaidi</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleUnderstood}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white font-bold text-xs md:text-sm shadow-[2px_2px_0_var(--fg)] cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {phase === 'checking-after-simple'
                    ? currentSlideIndex < LESSON_SLIDES.length - 1
                      ? 'Ndiyo, Sasa Nimeelewa — Endelea'
                      : 'Ndiyo, Sasa Nimeelewa — Maliza Kozi'
                    : currentSlideIndex < LESSON_SLIDES.length - 1
                    ? 'Ndiyo, Nimeelewa — Endelea'
                    : 'Nimeelewa — Maliza Kozi'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Play control visible across the entire whiteboard */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 p-2 rounded-2xl border-2 border-[var(--fg)] bg-[var(--surface)] shadow-[4px_4px_0_var(--fg)]">
        <button
          type="button"
          onClick={handleTogglePlay}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white text-xs font-extrabold cursor-pointer"
          aria-label={isPlaying ? 'Simamisha sauti' : 'Play sauti'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
          <span>{isLoadingClip ? 'Inapakia...' : isPlaying ? 'Simamisha' : 'Play'}</span>
        </button>
        <div className="hidden sm:block pr-2 text-[11px] leading-tight max-w-[200px] truncate">
          <div className="font-bold text-[var(--fg)] truncate">
            {slide.order}. {slide.shortTitle}
          </div>
          <div className="text-[var(--muted)] truncate">
            {activeCue ? activeCue.label : 'Sauti ya Mr. Michael'}
          </div>
        </div>
      </div>
    </section>
  );
};
