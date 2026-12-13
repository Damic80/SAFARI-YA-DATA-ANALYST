import React, { useEffect, useState } from 'react';
import {
  Download,
  Moon,
  Sun,
  PlayCircle,
  BookOpen,
  Compass,
  Radar,
  GraduationCap,
  Copy,
  Check
} from 'lucide-react';
import { LESSON_SLIDES } from './data/lessons';
import { ClassroomStage } from './components/ClassroomStage';
import { WhiteboardSlide } from './components/WhiteboardSlides';
import { SafariMentor, SkillRadar } from './components/SafariTools';
import { exportSafariNotesPptx } from './utils/exportPptx';
import {
  primeHtmlAudioForGesture,
  prioritizeSlideAudio,
  warmupInitialAudio
} from './utils/audioUnlock';

type ActiveSection = 'darasa' | 'maktaba' | 'mshauri' | 'ramani';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('darasa');
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('safari-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      return localStorage.getItem('safari-student-name') || '';
    } catch {
      return '';
    }
  });
  const [completedSlides, setCompletedSlides] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('safari-completed-slides');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(() => {
    try {
      const raw = localStorage.getItem('safari-slide-index');
      const idx = raw ? Number(raw) : 0;
      return idx >= 0 && idx < LESSON_SLIDES.length ? idx : 0;
    } catch {
      return 0;
    }
  });
  const [isExporting, setIsExporting] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [playRequestKey, setPlayRequestKey] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('safari-theme', dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      warmupInitialAudio(currentSlideIndex);
    }, 200);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaveStudentName = (name: string) => {
    setStudentName(name);
    try {
      localStorage.setItem('safari-student-name', name);
    } catch {
      // ignore
    }
  };

  const handleMarkSlideComplete = (slideId: string) => {
    setCompletedSlides((prev) => {
      if (prev.includes(slideId)) return prev;
      const next = [...prev, slideId];
      try {
        localStorage.setItem('safari-completed-slides', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleChangeSlideIndex = (idx: number) => {
    setCurrentSlideIndex(idx);
    try {
      localStorage.setItem('safari-slide-index', String(idx));
    } catch {
      // ignore
    }
  };

  const handleDownloadNotes = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await exportSafariNotesPptx(studentName || undefined);
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopy = (val: string) => {
    navigator.clipboard?.writeText(val).then(() => {
      setCopiedField(val);
      setTimeout(() => setCopiedField(null), 1800);
    }).catch(() => {});
  };

  const jumpToLessonInClassroom = (idx: number) => {
    primeHtmlAudioForGesture();
    prioritizeSlideAudio(idx);
    handleChangeSlideIndex(idx);
    setPlayRequestKey((k) => k + 1);
    setActiveSection('darasa');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-[var(--surface)] border-b-2 border-[var(--fg)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('darasa');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display font-extrabold text-lg tracking-tight text-[var(--fg)] whitespace-nowrap shrink-0 no-underline"
          >
            Safari ya Data
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[var(--muted)]">
            <button
              type="button"
              onClick={() => setActiveSection('darasa')}
              className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--fg)] hover:underline underline-offset-4 ${
                activeSection === 'darasa' ? 'text-[var(--teal)] underline font-bold' : ''
              }`}
            >
              Darasa
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('maktaba')}
              className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--fg)] hover:underline underline-offset-4 ${
                activeSection === 'maktaba' ? 'text-[var(--teal)] underline font-bold' : ''
              }`}
            >
              Maktaba
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('mshauri')}
              className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--fg)] hover:underline underline-offset-4 ${
                activeSection === 'mshauri' ? 'text-[var(--teal)] underline font-bold' : ''
              }`}
            >
              Mshauri
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('ramani')}
              className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--fg)] hover:underline underline-offset-4 ${
                activeSection === 'ramani' ? 'text-[var(--teal)] underline font-bold' : ''
              }`}
            >
              Ramani Yako
            </button>
            <button
              type="button"
              onClick={() => jumpToLessonInClassroom(13)}
              className="whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--fg)] hover:underline underline-offset-4"
            >
              Miradi
            </button>
          </nav>

          <button
            type="button"
            onClick={handleDownloadNotes}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white text-xs md:text-sm font-bold shadow-[2px_2px_0_var(--fg)] hover:translate-y-[-1px] transition-transform whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Inaandaa...' : 'Pakua Notes (.pptx)'}</span>
          </button>
        </div>
      </header>

      <div className="border-b border-[var(--line)] bg-[var(--surface-alt)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {[
              { id: 'darasa', label: 'Darasa la Sauti', icon: GraduationCap },
              { id: 'maktaba', label: 'Maktaba ya Ubao (14)', icon: BookOpen },
              { id: 'mshauri', label: 'Mshauri wa SAFARI', icon: Compass },
              { id: 'ramani', label: 'Ramani Yako (Radar)', icon: Radar }
            ].map((tab) => {
              const Icon = tab.icon;
              const isAct = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id as ActiveSection)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isAct
                      ? 'bg-[var(--surface)] text-[var(--fg)] border border-[var(--fg)] shadow-xs'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Badili mwanga au giza"
          >
            {dark ? <Sun className="w-3.5 h-3.5 text-[var(--gold)]" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{dark ? 'Mwanga' : 'Giza'}</span>
          </button>
        </div>
      </div>

      <main id="top" className="flex-1 max-w-[1200px] w-full mx-auto px-4 md:px-6 pb-16">
        {activeSection === 'darasa' && (
          <>
            <ClassroomStage
              studentName={studentName}
              onSaveStudentName={handleSaveStudentName}
              completedSlides={completedSlides}
              onMarkSlideComplete={handleMarkSlideComplete}
              currentSlideIndex={currentSlideIndex}
              onChangeSlideIndex={handleChangeSlideIndex}
              onDownloadNotes={handleDownloadNotes}
              playRequestKey={playRequestKey}
              onPlayRequestConsumed={() => setPlayRequestKey(0)}
            />

            <div className="mt-10 grid grid-cols-1 gap-8">
              <SafariMentor />
              <SkillRadar />
            </div>
          </>
        )}

        {activeSection === 'maktaba' && (
          <section className="py-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-hand text-2xl text-[var(--teal)] block">
                  Maktaba Kamili ya Michoro &amp; Muhtasari
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold">
                  Masomo Yote 14 ya Safari ya Data Analyst
                </h1>
                <p className="text-sm md:text-base text-[var(--muted)] mt-1 max-w-2xl">
                  Pitia bodi zote za ubaoni kwa mpangilio wa Data With Baraa, au bonyeza somo lolote
                  kumsikiliza Mr. Michael Jibulika akifundisha kwa kina.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadNotes}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--gold-soft)] text-xs font-bold cursor-pointer self-start"
              >
                <Download className="w-4 h-4" /> Pakua PowerPoint Zote (.pptx)
              </button>
            </div>

            {LESSON_SLIDES.map((s, idx) => (
              <article key={s.id} className="wb-card p-5 md:p-7 bg-[var(--surface)] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                  <div>
                    <span className="font-hand text-xl text-[var(--teal)]">{s.tag}</span>
                    <h2 className="text-xl md:text-2xl font-extrabold">{s.title}</h2>
                    <p className="text-sm text-[var(--muted)] mt-1">{s.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToLessonInClassroom(idx)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] bg-[var(--teal)] text-white text-xs font-bold shrink-0 cursor-pointer shadow-[2px_2px_0_var(--fg)]"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>Msikilize Mr. Michael</span>
                  </button>
                </div>

                <WhiteboardSlide slideId={s.id} activeCueId={null} />
              </article>
            ))}
          </section>
        )}

        {activeSection === 'mshauri' && (
          <section className="py-8">
            <SafariMentor />
          </section>
        )}

        {activeSection === 'ramani' && (
          <section className="py-8">
            <SkillRadar />
          </section>
        )}
      </main>

      <footer className="bg-[var(--fg)] text-[var(--bg)] py-10 border-t-4 border-[var(--teal)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--gold-soft)]">
              DAMIC GLOBAL SERVICES
            </h3>
            <p className="font-bold text-base">Data. Statistics. Insight.</p>
            <p className="text-sm opacity-85">
              Kujenga wachambuzi wa data wa kiwango cha kimataifa kwa lugha ya Kiswahili sanifu na
              mifano halisi.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--gold-soft)]">
              Mwandaaji &amp; Mwalimu
            </h3>
            <p className="font-bold text-base">Mr. Michael Jibulika</p>
            <p className="text-sm opacity-85">
              BSc. in Mathematics &amp; Statistics — Chuo Kikuu cha Dodoma (UDOM)
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--gold-soft)]">
              Wasiliana
            </h3>
            <div className="flex items-center gap-2 text-sm">
              <span>Simu: +255774303294</span>
              <button
                type="button"
                onClick={() => handleCopy('+255774303294')}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-current text-xs cursor-pointer"
              >
                {copiedField === '+255774303294' ? (
                  <>
                    <Check className="w-3 h-3" /> Imenakiliwa
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> Nakili
                  </>
                )}
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span>Barua pepe: jibulikamichael@gmail.com</span>
              <button
                type="button"
                onClick={() => handleCopy('jibulikamichael@gmail.com')}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-current text-xs cursor-pointer"
              >
                {copiedField === 'jibulikamichael@gmail.com' ? (
                  <>
                    <Check className="w-3 h-3" /> Imenakiliwa
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> Nakili
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
