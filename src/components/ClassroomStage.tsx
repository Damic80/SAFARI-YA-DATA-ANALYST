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
  Hand
} from 'lucide-react';
import { LESSON_SLIDES, SYSTEM_AUDIO, type LessonSlide } from '../data/lessons';
import { WhiteboardSlide } from './WhiteboardSlides';

interface ClassroomStageProps {
  studentName: string;
  onSaveStudentName: (name: string) => void;
  completedSlides: string[];
  onMarkSlideComplete: (slideId: string) => void;
  currentSlideIndex: number;
  onChangeSlideIndex: (index: number) => void;
  onDownloadNotes: () => void;
}

type LessonPhase = 'onboarding' | 'readying' | 'teaching' | 'mid-checking' | 'checking';
type NarrationMode = 'main' | 'simple';

function resolveAsset(relPath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relPath.replace(/^\/+/, '')}`;
}

export const ClassroomStage: React.FC<ClassroomStageProps> = ({
  studentName,
  onSaveStudentName,
  completedSlides,
  onMarkSlideComplete,
  currentSlideIndex,
  onChangeSlideIndex,
  onDownloadNotes
}) => {
  const [nameInput, setNameInput] = useState(studentName);
  const [phase, setPhase] = useState<LessonPhase>(studentName ? 'teaching' : 'onboarding');
  const [mode, setMode] = useState<NarrationMode>('main');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.15>(1);
  const [audioStatusMsg, setAudioStatusMsg] = useState<string>('');
  const [hasStartedAudioOnce, setHasStartedAudioOnce] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  // Two audio channels: lessonAudio preserves exact position while systemAudio asks check-ins/praise
  const lessonAudioRef = useRef<HTMLAudioElement | null>(null);
  const systemAudioRef = useRef<HTMLAudioElement | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const systemNextActionRef = useRef<'none' | 'start-slide-1' | 'next-slide'>('none');
  const midCheckedSlidesRef = useRef<Set<string>>(new Set());
  const lastScrolledSpotRef = useRef<string | null>(null);
  const slideIndexRef = useRef<number>(currentSlideIndex);
  slideIndexRef.current = currentSlideIndex;

  const slide: LessonSlide = LESSON_SLIDES[currentSlideIndex] || LESSON_SLIDES[0];

  const activeCue = useMemo(() => {
    if ((phase !== 'teaching' && phase !== 'mid-checking') || mode !== 'main') return null;
    const found = slide.cues.find(
      (c) => progressPct >= c.startPct && progressPct <= c.endPct
    );
    return found || (isPlaying || phase === 'mid-checking' ? slide.cues[0] : null);
  }, [phase, mode, slide, progressPct, isPlaying]);

  const activeCueId = activeCue ? activeCue.targetId : null;

  useEffect(() => {
    if (!activeCueId || lastScrolledSpotRef.current === activeCueId) return;
    lastScrolledSpotRef.current = activeCueId;
    const el = document.querySelector(`[data-spot="${activeCueId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeCueId]);

  const preloadAsset = (relPath: string) => {
    if (!relPath || blobCacheRef.current.has(relPath)) return;
    const url = resolveAsset(relPath);
    fetch(url)
      .then((r) => (r.ok ? r.blob() : null))
      .then((blob) => {
        if (blob) {
          blobCacheRef.current.set(relPath, URL.createObjectURL(blob));
        }
      })
      .catch(() => {});
  };

  // Preload system voices, current simple analogy, and next slide audio for zero-gap playback
  useEffect(() => {
    Object.values(SYSTEM_AUDIO).forEach((item) => preloadAsset(item.filename));
  }, []);

  useEffect(() => {
    preloadAsset(slide.audioMain);
    preloadAsset(slide.audioSimple);
    const next = LESSON_SLIDES[currentSlideIndex + 1];
    if (next) preloadAsset(next.audioMain);
  }, [currentSlideIndex, slide.audioMain, slide.audioSimple]);

  const getCachedSrc = (relPath: string) =>
    blobCacheRef.current.get(relPath) || resolveAsset(relPath);

  const stopAllAudio = () => {
    if (lessonAudioRef.current) {
      lessonAudioRef.current.pause();
    }
    if (systemAudioRef.current) {
      systemAudioRef.current.pause();
      systemAudioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const playSystemClip = (
    relPath: string,
    afterAction: 'none' | 'start-slide-1' | 'next-slide' = 'none'
  ) => {
    const sys = systemAudioRef.current;
    if (!sys) return;
    if (lessonAudioRef.current) {
      lessonAudioRef.current.pause();
    }
    systemNextActionRef.current = afterAction;
    setAudioStatusMsg('');
    setHasStartedAudioOnce(true);

    sys.src = getCachedSrc(relPath);
    sys.playbackRate = playbackRate;
    sys
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
        setAudioStatusMsg('Bonyeza kitufe cha Play ili kusikiliza sauti ya Mr. Michael.');
      });
  };

  const playLessonAudio = (relPath: string, resumeIfPaused = false) => {
    const audio = lessonAudioRef.current;
    if (!audio) return;
    if (systemAudioRef.current) {
      systemAudioRef.current.pause();
      systemAudioRef.current.currentTime = 0;
    }
    systemNextActionRef.current = 'none';
    setAudioStatusMsg('');
    setHasStartedAudioOnce(true);

    if (!resumeIfPaused || audio.getAttribute('data-rel') !== relPath) {
      audio.src = getCachedSrc(relPath);
      audio.setAttribute('data-rel', relPath);
      audio.load();
    }
    audio.playbackRate = playbackRate;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
        setAudioStatusMsg('Bonyeza kitufe cha Play ili kusikiliza sauti ya Mr. Michael.');
      });
  };

  useEffect(() => {
    if (lessonAudioRef.current) lessonAudioRef.current.playbackRate = playbackRate;
    if (systemAudioRef.current) systemAudioRef.current.playbackRate = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    const lessonAudio = new Audio();
    const systemAudio = new Audio();
    lessonAudio.preload = 'auto';
    systemAudio.preload = 'auto';
    lessonAudioRef.current = lessonAudio;
    systemAudioRef.current = systemAudio;

    const handleLessonTime = () => {
      if (!lessonAudio.duration || Number.isNaN(lessonAudio.duration)) return;
      const pct = (lessonAudio.currentTime / lessonAudio.duration) * 100;
      setCurrentTimeSec(lessonAudio.currentTime);
      setDurationSec(lessonAudio.duration);
      setProgressPct(pct);

      const curSlide = LESSON_SLIDES[slideIndexRef.current];
      if (
        curSlide &&
        curSlide.midCheckpointPct &&
        !midCheckedSlidesRef.current.has(curSlide.id) &&
        lessonAudio.getAttribute('data-rel') === curSlide.audioMain &&
        pct >= curSlide.midCheckpointPct &&
        pct < curSlide.midCheckpointPct + 6
      ) {
        midCheckedSlidesRef.current.add(curSlide.id);
        lessonAudio.pause();
        setIsPlaying(false);
        setPhase('mid-checking');
        playSystemClip(SYSTEM_AUDIO.check.filename, 'none');
      }
    };

    const handleLessonEnded = () => {
      setIsPlaying(false);
      setProgressPct(100);
      setPhase('checking');
      playSystemClip(SYSTEM_AUDIO.check.filename, 'none');
    };

    const handleSystemEnded = () => {
      setIsPlaying(false);
      const action = systemNextActionRef.current;
      systemNextActionRef.current = 'none';

      if (action === 'start-slide-1') {
        setPhase('teaching');
        setMode('main');
        setQuizAnswer(null);
        midCheckedSlidesRef.current.delete(LESSON_SLIDES[0].id);
        onChangeSlideIndex(0);
        playLessonAudio(LESSON_SLIDES[0].audioMain, false);
      } else if (action === 'next-slide') {
        const nextIdx = Math.min(slideIndexRef.current + 1, LESSON_SLIDES.length - 1);
        const nextSlide = LESSON_SLIDES[nextIdx];
        onChangeSlideIndex(nextIdx);
        setPhase('teaching');
        setMode('main');
        setProgressPct(0);
        setQuizAnswer(null);
        midCheckedSlidesRef.current.delete(nextSlide.id);
        playLessonAudio(nextSlide.audioMain, false);
      }
    };

    const handleError = () => {
      setIsPlaying(false);
      setAudioStatusMsg('Sauti inaandaliwa au haikupatikana. Jaribu kubonyeza Play tena.');
    };

    lessonAudio.addEventListener('timeupdate', handleLessonTime);
    lessonAudio.addEventListener('ended', handleLessonEnded);
    lessonAudio.addEventListener('error', handleError);
    systemAudio.addEventListener('ended', handleSystemEnded);
    systemAudio.addEventListener('error', handleError);

    return () => {
      lessonAudio.pause();
      systemAudio.pause();
      lessonAudio.removeEventListener('timeupdate', handleLessonTime);
      lessonAudio.removeEventListener('ended', handleLessonEnded);
      lessonAudio.removeEventListener('error', handleError);
      systemAudio.removeEventListener('ended', handleSystemEnded);
      systemAudio.removeEventListener('error', handleError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTogglePlay = () => {
    if (phase === 'onboarding') {
      const sys = systemAudioRef.current;
      if (sys && !sys.paused) {
        sys.pause();
        setIsPlaying(false);
      } else {
        playSystemClip(SYSTEM_AUDIO.intro.filename, 'none');
      }
      return;
    }

    if (phase === 'mid-checking') {
      handleContinueAfterMidCheck();
      return;
    }

    const lessonAudio = lessonAudioRef.current;
    if (!lessonAudio) return;
    const rel = mode === 'simple' ? slide.audioSimple : slide.audioMain;

    if (!lessonAudio.src || lessonAudio.getAttribute('data-rel') !== rel) {
      setPhase('teaching');
      playLessonAudio(rel, false);
      return;
    }

    if (isPlaying) {
      stopAllAudio();
    } else {
      if (systemAudioRef.current) {
        systemAudioRef.current.pause();
        systemAudioRef.current.currentTime = 0;
      }
      setPhase('teaching');
      lessonAudio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioStatusMsg('');
        })
        .catch(() => {
          setAudioStatusMsg('Bonyeza Play tena kuanza sauti.');
        });
    }
  };

  const handleStartWithStudentName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    onSaveStudentName(cleaned);
    setPhase('readying');
    playSystemClip(SYSTEM_AUDIO.ready.filename, 'start-slide-1');
  };

  const handleSelectSlide = (idx: number, autoPlay = true) => {
    const target = LESSON_SLIDES[idx];
    onChangeSlideIndex(idx);
    setPhase('teaching');
    setMode('main');
    setProgressPct(0);
    setCurrentTimeSec(0);
    setQuizAnswer(null);
    midCheckedSlidesRef.current.delete(target.id);
    lastScrolledSpotRef.current = null;
    if (autoPlay) {
      playLessonAudio(target.audioMain, false);
    } else {
      stopAllAudio();
    }
  };

  const handleContinueAfterMidCheck = () => {
    setPhase('teaching');
    playLessonAudio(slide.audioMain, true);
  };

  const handleUnderstood = () => {
    onMarkSlideComplete(slide.id);
    if (currentSlideIndex < LESSON_SLIDES.length - 1) {
      setPhase('readying');
      playSystemClip(SYSTEM_AUDIO.praise.filename, 'next-slide');
    } else {
      playSystemClip(SYSTEM_AUDIO.praise.filename, 'none');
      setPhase('teaching');
    }
  };

  const handleNotUnderstood = () => {
    setMode('simple');
    setPhase('teaching');
    setProgressPct(0);
    playLessonAudio(slide.audioSimple, false);
  };

  const handleJumpToCue = (targetId: string) => {
    if (mode !== 'main' || phase !== 'teaching') {
      setMode('main');
      setPhase('teaching');
    }
    const cue = slide.cues.find((c) => c.targetId === targetId);
    if (!cue) return;
    const lessonAudio = lessonAudioRef.current;
    if (!lessonAudio) return;

    if (slide.midCheckpointPct && cue.startPct >= slide.midCheckpointPct) {
      midCheckedSlidesRef.current.add(slide.id);
    }

    const targetRel = slide.audioMain;
    if (lessonAudio.getAttribute('data-rel') !== targetRel || !lessonAudio.duration) {
      playLessonAudio(targetRel, false);
      return;
    }
    if (systemAudioRef.current) {
      systemAudioRef.current.pause();
    }
    lessonAudio.currentTime = (cue.startPct / 100) * lessonAudio.duration;
    if (lessonAudio.paused) {
      lessonAudio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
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
                ubaoni, mifano halisi ya maisha ya Kitanzania, na mwalimu anayekufundisha kwa sauti
                moja kwa moja hatua kwa hatua bila kukuruka.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => playSystemClip(SYSTEM_AUDIO.intro.filename, 'none')}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white font-bold text-sm shadow-[3px_3px_0_var(--fg)] hover:translate-y-[-1px] transition-transform cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  {isPlaying ? 'Mr. Michael Anajitambulisha...' : 'Sikiliza Utambulisho wa Mr. Michael'}
                </button>
                {isPlaying && (
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] text-sm font-bold cursor-pointer"
                  >
                    <Pause className="w-4 h-4" /> Simamisha Sauti
                  </button>
                )}
              </div>

              {audioStatusMsg && (
                <p className="text-xs font-semibold text-[var(--coral)]">{audioStatusMsg}</p>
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
                  <span>Niko Tayari — Tuanze Somo la Kwanza</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <p className="text-xs text-[var(--muted)]">
                  Ukibonyeza kuanza, Mr. Michael atakuongoza kwa sauti live na kukuonyesha kila kipengele ubaoni.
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
                <GraduationCap className="w-6 h-6 text-[var(--teal)]" />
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
                    stopAllAudio();
                    setPhase('onboarding');
                  }}
                  className="underline hover:text-[var(--teal)] cursor-pointer"
                >
                  Badili jina
                </button>
              </div>
              <h2 className="text-lg md:text-xl font-extrabold leading-snug mt-0.5">
                {phase === 'readying'
                  ? `Karibu sana ${studentName}, tunaandaa ubao...`
                  : `${slide.order}. ${slide.shortTitle}`}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white text-xs font-bold shadow-[2px_2px_0_var(--fg)] cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Simamisha' : hasStartedAudioOnce ? 'Endelea Kusikiliza' : 'Anza Kusikiliza'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                midCheckedSlidesRef.current.delete(slide.id);
                setPhase('teaching');
                playLessonAudio(mode === 'simple' ? slide.audioSimple : slide.audioMain, false);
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

        <div className="mt-4 pt-3 border-t border-[var(--line)] space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-mono-code text-xs text-[var(--muted)] w-10">{fmtTime(currentTimeSec)}</span>
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={progressPct}
              aria-label="Maendeleo ya sauti ya somo"
              onChange={(e) => {
                const pct = Number(e.target.value);
                setProgressPct(pct);
                if (slide.midCheckpointPct && pct >= slide.midCheckpointPct) {
                  midCheckedSlidesRef.current.add(slide.id);
                }
                if (lessonAudioRef.current && lessonAudioRef.current.duration) {
                  lessonAudioRef.current.currentTime = (pct / 100) * lessonAudioRef.current.duration;
                }
              }}
              className="w-full accent-[var(--teal)] cursor-pointer"
            />
            <span className="font-mono-code text-xs text-[var(--muted)] w-10 text-right">{fmtTime(durationSec)}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              {activeCue ? (
                <span className="font-semibold text-[var(--coral)]">
                  Tupo pamoja, <b>{studentName}</b>? Angalia ubaoni → <b>{activeCue.label}</b> ({activeCue.hint})
                </span>
              ) : (
                <span className="text-[var(--muted)]">
                  {studentName}, bonyeza kisanduku chochote ubaoni au bonyeza <b>Anza Kusikiliza</b> kumsikiliza Mr. Michael.
                </span>
              )}
            </div>
            <span className="font-mono-code text-[var(--muted)]">
              Umekamilisha {completedSlides.length}/{LESSON_SLIDES.length} masomo
            </span>
          </div>
          {audioStatusMsg && (
            <p className="text-xs font-semibold text-[var(--coral)]">{audioStatusMsg}</p>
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

      {phase === 'mid-checking' && slide.midCheckQuestion && (
        <div
          role="dialog"
          aria-live="assertive"
          className="wb-card p-5 md:p-6 border-2 border-[var(--coral)] bg-[var(--coral-soft)]/50 space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--coral)]">
            <Hand className="w-4 h-4" />
            <span>Swali la Katikati la Mr. Michael · {studentName}</span>
          </div>
          <h3 className="text-lg md:text-xl font-extrabold leading-snug">
            {studentName}, {slide.midCheckQuestion.charAt(0).toLowerCase() + slide.midCheckQuestion.slice(1)}
          </h3>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleContinueAfterMidCheck}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white font-bold text-xs md:text-sm shadow-[2px_2px_0_var(--fg)] cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Ndiyo Mr. Michael, tupo pamoja — Endelea</span>
            </button>
            <button
              type="button"
              onClick={handleNotUnderstood}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] text-[var(--coral)] font-bold text-xs md:text-sm cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Bado kidogo — Nielezee kwa mfano mwepesi</span>
            </button>
          </div>
        </div>
      )}

      {mode === 'simple' && (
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
                  setMode('main');
                  midCheckedSlidesRef.current.delete(slide.id);
                  playLessonAudio(slide.audioMain, false);
                }}
                className="mt-2 text-xs font-bold underline text-[var(--fg)] cursor-pointer"
              >
                Rudi kwenye somo kamili la ubaoni
              </button>
            </div>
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
            phase === 'checking'
              ? 'border-[var(--coral)] bg-[var(--coral-soft)]/45 shadow-[4px_4px_0_var(--fg)]'
              : 'border-[var(--line)] bg-[var(--surface-alt)]'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--teal)]">
                <UserCheck className="w-4 h-4" />
                <span>Ukaguzi wa Uelewa · {studentName}</span>
              </div>
              <h3 className="text-base md:text-lg font-extrabold">
                {studentName}, {slide.checkQuestion.charAt(0).toLowerCase() + slide.checkQuestion.slice(1)}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleNotUnderstood}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--surface)] text-[var(--coral)] font-bold text-xs md:text-sm hover:bg-[var(--coral-soft)] cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Sijaelewa — Nielezee Rahisi Zaidi</span>
              </button>

              <button
                type="button"
                onClick={handleUnderstood}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white font-bold text-xs md:text-sm shadow-[2px_2px_0_var(--fg)] cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {currentSlideIndex < LESSON_SLIDES.length - 1
                    ? 'Ndiyo, Nimeelewa — Endelea'
                    : 'Nimeelewa — Maliza Kozi'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
