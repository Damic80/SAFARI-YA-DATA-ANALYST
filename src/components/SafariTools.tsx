import React, { useEffect, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

interface SafariStepData {
  letter: string;
  title: string;
  questions: string[];
  actions: string[];
  avoid: string[];
  deliverable: string;
}

const SAFARI_STEPS: SafariStepData[] = [
  {
    letter: 'S',
    title: 'S · Swali',
    questions: [
      'Uamuzi gani utategemea jibu?',
      'Metric inamaanisha nini hasa?',
      'Nani atatumia jibu hili?'
    ],
    actions: [
      'Andika swali kwa sentensi moja',
      'Andika H₀, H₁ na α kabla ya kuona data',
      'Andika mpango mfupi wa uchambuzi (SAP)'
    ],
    avoid: [
      'Kuanza bila swali',
      'Maswali yasiyopimika',
      'Kubadilisha swali baada ya kuona data'
    ],
    deliverable: 'Ukurasa mmoja: swali, metrics, hypotheses na mpango.'
  },
  {
    letter: 'A',
    title: 'A · Angalia Data',
    questions: [
      'Data ilikusanywaje na nani?',
      'Kila column ina maana gani na unit gani?',
      'Idadi ya rows inalingana na chanzo?'
    ],
    actions: [
      'Soma data dictionary',
      'Angalia shape, types, head na tail',
      'Hesabu missing kwa kila column'
    ],
    avoid: [
      'Kuamini data bila kukagua',
      'Namba zilizosomwa kama text',
      'Kuhariri raw file'
    ],
    deliverable: 'Muhtasari wa data: n, columns, matatizo ya awali.'
  },
  {
    letter: 'F',
    title: 'F · Fanya Usafi',
    questions: [
      'Missing ni MCAR, MAR au MNAR?',
      'Outlier hii ni kosa au thamani halisi?',
      'Kila mabadiliko nimeyaandika?'
    ],
    actions: [
      'Shughulikia duplicates kwa sababu iliyoandikwa',
      'Sanifisha makundi na units',
      'Chunguza outliers kwa njia mbili kisha uamue'
    ],
    avoid: [
      'Kufuta outlier halisi',
      'Mean imputation ya haraka',
      'Join bila kukagua row count'
    ],
    deliverable: 'Data safi (iliyo kando na raw) na cleaning log.'
  },
  {
    letter: 'A',
    title: 'A · Analiza',
    questions: [
      'Variable ni ya aina gani?',
      'Vikundi vingapi, vinajitegemea?',
      'Assumptions zimetimia (normality, Levene)?'
    ],
    actions: [
      'Fanya EDA kwa chati na summary',
      'Kagua assumptions',
      'Chagua test kwa mti na ripoti effect size na CI'
    ],
    avoid: [
      'Test isiyo sahihi',
      'p-hacking',
      'Kusoma mstari usio sahihi wa output'
    ],
    deliverable: 'Matokeo: statistic, df, p, effect size, 95% CI, n.'
  },
  {
    letter: 'R',
    title: 'R · Rudia na Hakiki',
    questions: [
      'Hitimisho linabaki nikiondoa outliers?',
      'Linabaki nikitumia test mbadala?',
      'Code inatoa matokeo yale yale nikiirudia?'
    ],
    actions: [
      'Fanya sensitivity analysis',
      'Kokotoa namba muhimu kwa njia ya pili',
      'Endesha code upya kutoka raw'
    ],
    avoid: [
      'Kutorudia code',
      'Data leakage',
      'Kutokaguliwa na mtu mwingine'
    ],
    deliverable: 'Orodha ya ukaguzi uliopita na matokeo ya sensitivity.'
  },
  {
    letter: 'I',
    title: 'I · Isimulie',
    questions: [
      'Mkurugenzi ataelewa ndani ya sekunde 30?',
      'Namba za text na table zinalingana?',
      'Nimetaja limitations?'
    ],
    actions: [
      'Andika executive summary',
      'Chati/jedwali moja kwa ujumbe mmoja',
      'Toa pendekezo linalotekelezeka'
    ],
    avoid: [
      'Kudai causation',
      'Kumwaga namba nyingi',
      'Kuficha limitations'
    ],
    deliverable: 'Ripoti au dashboard yenye pendekezo.'
  }
];

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveLS<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore
  }
}

export const SafariMentor: React.FC = () => {
  const [done, setDone] = useState<number[]>(() =>
    loadLS('safari-done', [0, 0, 0, 0, 0, 0])
  );
  const [activeIdx, setActiveIdx] = useState<number>(0);

  useEffect(() => {
    saveLS('safari-done', done);
  }, [done]);

  const step = SAFARI_STEPS[activeIdx];
  const completedCount = done.reduce((a, b) => a + b, 0);

  const toggleDone = () => {
    const next = [...done];
    next[activeIdx] = next[activeIdx] ? 0 : 1;
    setDone(next);
    if (next[activeIdx] && activeIdx < 5) {
      setActiveIdx(activeIdx + 1);
    }
  };

  return (
    <div id="mshauri" className="wb-card p-5 md:p-7 bg-[var(--surface)] space-y-5">
      <div>
        <span className="font-hand text-2xl text-[var(--teal)] block">Mfumo wa Mshauri</span>
        <h2 className="text-2xl md:text-3xl font-extrabold">Mshauri wa SAFARI: Uko Hatua Gani Leo?</h2>
        <p className="text-sm text-[var(--muted)] mt-1 max-w-2xl">
          Chagua herufi ya hatua uliyopo kwenye mradi wako. Mshauri anakuonyesha maswali ya kujiuliza,
          kazi za kufanya, makosa ya kuepuka, na kitu cha kutoa kabla ya kuendelea.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Hatua za SAFARI">
        {SAFARI_STEPS.map((st, idx) => {
          const isCur = idx === activeIdx;
          const isDone = Boolean(done[idx]);
          return (
            <button
              key={st.title}
              type="button"
              role="tab"
              aria-selected={isCur}
              onClick={() => setActiveIdx(idx)}
              className={`relative w-12 h-12 rounded-xl border-2 border-[var(--fg)] font-display font-extrabold text-xl cursor-pointer transition-transform ${
                isCur
                  ? 'bg-[var(--teal)] text-white shadow-[3px_3px_0_var(--fg)] -translate-y-0.5'
                  : 'bg-[var(--surface-alt)] text-[var(--fg)] hover:bg-[var(--teal-soft)]'
              }`}
            >
              {st.letter}
              {isDone && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[var(--gold)] text-[#111] border-2 border-[var(--fg)] grid place-items-center text-[10px]">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-extrabold">{step.title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="p-4 rounded-xl border-2 border-[var(--line)] bg-[var(--surface-alt)]">
            <h4 className="font-bold text-sm text-[var(--teal)] mb-2">Jiulize</h4>
            <ul className="text-xs space-y-1.5 list-disc pl-4">
              {step.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-xl border-2 border-[var(--line)] bg-[var(--surface-alt)]">
            <h4 className="font-bold text-sm text-[var(--blue)] mb-2">Fanya</h4>
            <ul className="text-xs space-y-1.5 list-disc pl-4">
              {step.actions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-xl border-2 border-[var(--coral)] bg-[var(--coral-soft)]/30">
            <h4 className="font-bold text-sm text-[var(--coral)] mb-2">Epuka</h4>
            <ul className="text-xs space-y-1.5 list-disc pl-4">
              {step.avoid.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-xl border-2 border-[var(--gold)] bg-[var(--gold-soft)]/35">
            <h4 className="font-bold text-sm text-[var(--gold)] mb-2">Utoe (Deliverable)</h4>
            <p className="text-xs leading-relaxed">{step.deliverable}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={toggleDone}
            className={`px-4 py-2.5 rounded-xl border-2 border-[var(--fg)] font-bold text-xs cursor-pointer ${
              done[activeIdx] ? 'bg-[var(--surface-alt)] text-[var(--fg)]' : 'bg-[var(--gold-soft)] text-[#111]'
            }`}
          >
            {done[activeIdx] ? 'Rudisha: Bado sijamaliza hatua hii' : 'Nimemaliza hatua hii ✓'}
          </button>

          <div className="flex-1 max-w-sm">
            <div className="h-3 rounded-full border-2 border-[var(--fg)] bg-[var(--bg)] overflow-hidden">
              <div
                className="h-full bg-[var(--teal)] transition-all duration-300"
                style={{ width: `${(completedCount * 100) / 6}%` }}
              />
            </div>
            <div className="text-xs text-[var(--muted)] mt-1 font-mono-code">
              Umemaliza {completedCount} kati ya 6 za SAFARI
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PILLARS = ['Swali', 'Takwimu', 'Data', 'Kuona', 'Hadithi', 'Fani', 'Maadili'];
const PILLAR_TIPS = [
  'Geuza matatizo 5 ya biashara kuwa maswali ya data yenye metric na muda.',
  'Jifunze p-value, CI na effect size, kisha tumia mti wa test kwa mifano 3.',
  'Andika data dictionary na orodha ya matatizo ya ubora ya dataset moja.',
  'Chora upya chati 3 mbaya kwa kutumia kanuni za chati.',
  'Andika executive summary ya sentensi 3 kwa matokeo yoyote.',
  'Chagua fani moja, andika KPIs 5 na jinsi zinavyopimwa.',
  'Weka folda raw/clean/code/outputs na cleaning log ya mabadiliko matatu.'
];

export const SkillRadar: React.FC = () => {
  const [scores, setScores] = useState<number[]>(() =>
    loadLS('safari-radar', [2, 2, 2, 2, 2, 2, 2])
  );

  useEffect(() => {
    saveLS('safari-radar', scores);
  }, [scores]);

  const cx = 250;
  const cy = 225;
  const R = 145;

  const pt = (val: number, i: number): [number, number] => {
    const angle = ((-90 + (i * 360) / 7) * Math.PI) / 180;
    return [cx + ((R * val) / 5) * Math.cos(angle), cy + ((R * val) / 5) * Math.sin(angle)];
  };

  const polyPoints = (vals: number[]) =>
    vals
      .map((v, i) => {
        const [x, y] = pt(v, i);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const minVal = Math.min(...scores);
  const weakestIdx = scores.indexOf(minVal);
  const sum = scores.reduce((a, b) => a + b, 0);

  return (
    <div id="ramani" className="wb-card p-5 md:p-7 bg-[var(--surface)] space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-hand text-2xl text-[var(--teal)] block">Ramani Yako Binafsi</span>
          <h2 className="text-2xl md:text-3xl font-extrabold">Jipime: Ujuzi Wako Uko Wapi Leo?</h2>
          <p className="text-sm text-[var(--muted)] mt-1 max-w-2xl">
            Jipe alama 0 hadi 5 kwa kila nguzo. Picha inaonyesha umbo la ujuzi wako, na unapewa nguzo ya kuanza nayo leo.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setScores([2, 2, 2, 2, 2, 2, 2])}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--line)] text-xs font-semibold hover:border-[var(--fg)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Rudisha 2/5
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 overflow-x-auto">
          <svg viewBox="0 0 500 450" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Chati ya radar ya nguzo saba">
            {[1, 2, 3, 4, 5].map((ring) => (
              <polygon
                key={ring}
                points={polyPoints(PILLARS.map(() => ring))}
                fill="none"
                stroke="var(--line)"
                strokeWidth="1.5"
              />
            ))}
            {PILLARS.map((name, i) => {
              const [ex, ey] = pt(5, i);
              const [lx, ly] = pt(6.1, i);
              const cos = Math.cos(((-90 + (i * 360) / 7) * Math.PI) / 180);
              return (
                <g key={name}>
                  <line x1={cx} y1={cy} x2={ex} y2={ey} stroke="var(--line)" strokeWidth="1.5" />
                  <text
                    x={lx}
                    y={ly + 4}
                    textAnchor={cos > 0.3 ? 'start' : cos < -0.3 ? 'end' : 'middle'}
                    className="font-bold text-[13px]"
                  >
                    {name} ({scores[i]})
                  </text>
                </g>
              );
            })}
            <polygon
              points={polyPoints(scores)}
              className="wb-node-teal"
              style={{ fillOpacity: 0.55 }}
            />
            {scores.map((v, i) => {
              const [px, py] = pt(v, i);
              return (
                <circle
                  key={PILLARS[i]}
                  cx={px}
                  cy={py}
                  r="5.5"
                  fill="var(--teal)"
                  stroke="var(--fg)"
                  strokeWidth="2"
                />
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          {PILLARS.map((name, i) => (
            <label key={name} className="block space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span>{i + 1}. {name}</span>
                <span className="font-mono-code text-[var(--teal)]">{scores[i]} / 5</span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                value={scores[i]}
                onChange={(e) => {
                  const next = [...scores];
                  next[i] = Number(e.target.value);
                  setScores(next);
                }}
                className="w-full accent-[var(--teal)] cursor-pointer"
              />
            </label>
          ))}

          <div className="p-4 rounded-xl border-2 border-[var(--teal)] bg-[var(--teal-soft)]/50 text-sm">
            {sum >= 28 ? (
              <p className="font-semibold">
                Umbo lako ni imara sana ({sum}/35). Hatua inayofuata: jenga mradi kamili wa SAFARI (Mradi 4)!
              </p>
            ) : (
              <p>
                <b>Anza na nguzo ya {PILLARS[weakestIdx]}</b> (alama {minVal}/5):{' '}
                {PILLAR_TIPS[weakestIdx]}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
