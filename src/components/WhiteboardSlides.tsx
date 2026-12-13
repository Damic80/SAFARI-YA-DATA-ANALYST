import React, { useState } from 'react';
import { Check, X, Sparkles, RotateCcw, Plus, ShieldAlert, GitBranch, Briefcase } from 'lucide-react';
import type { SlideCue } from '../data/lessons';

interface WhiteboardSlideProps {
  slideId: string;
  activeCueId: string | null;
  onSelectCue?: (targetId: string) => void;
  cues?: SlideCue[];
}

function Spot({
  id,
  activeId,
  onSelect,
  className = '',
  children
}: {
  id: string;
  activeId: string | null;
  onSelect?: (id: string) => void;
  className?: string;
  children: React.ReactNode;
}) {
  const isActive = activeId === id;
  const hasAny = activeId !== null;
  return (
    <div
      data-spot={id}
      onClick={() => onSelect?.(id)}
      className={`spotlight-target rounded-xl transition-all ${
        isActive ? 'spotlight-active ring-2 ring-[var(--coral)]' : hasAny ? 'spotlight-dim hover:opacity-100' : ''
      } ${onSelect ? 'cursor-pointer' : ''} ${className}`}
    >
      {isActive && (
        <div className="absolute -top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-[var(--fg)] bg-[var(--coral)] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
          <span>Mr. Michael anafafanua hapa</span>
        </div>
      )}
      {children}
    </div>
  );
}

export const WhiteboardSlide: React.FC<WhiteboardSlideProps> = ({
  slideId,
  activeCueId,
  onSelectCue
}) => {
  const [salaries, setSalaries] = useState<number[]>([500000, 550000, 600000, 650000, 700000]);
  const [testGoal, setTestGoal] = useState<'compare' | 'relate' | 'predict'>('compare');
  const [groups, setGroups] = useState<'2-ind' | '2-pair' | '3+' | 'cat'>('2-ind');
  const [isNormal, setIsNormal] = useState<boolean>(true);

  if (slideId === 'picha-kubwa') {
    return (
      <div className="space-y-5">
        <div className="wb-card-sm p-3 md:p-4 overflow-x-auto bg-[var(--surface-alt)]">
          <svg viewBox="0 0 920 560" className="w-full min-w-[660px] h-auto" role="img" aria-label="Nguzo saba za Data Analyst">
            <g stroke="var(--line)" strokeWidth="2.5" strokeDasharray="6 5" fill="none">
              <path d="M460 250 L460 110" />
              <path d="M460 250 L705 135" />
              <path d="M460 250 L760 295" />
              <path d="M460 250 L595 415" />
              <path d="M460 250 L325 415" />
              <path d="M460 250 L160 295" />
              <path d="M460 250 L215 135" />
            </g>
            <path d="M460 320 L460 476" stroke="var(--gold)" strokeWidth="2.5" strokeDasharray="6 5" fill="none" />

            <circle cx="460" cy="250" r="70" className="wb-node-gold" />
            <text x="460" y="242" textAnchor="middle" className="svg-title text-[17px]">Data</text>
            <text x="460" y="264" textAnchor="middle" className="svg-title text-[17px]">Analyst</text>
            <text x="460" y="284" textAnchor="middle" className="svg-muted text-[10.5px]">Mtoa Majibu Sahihi</text>

            <g
              opacity={!activeCueId || activeCueId === 'picha-green' ? 1 : 0.4}
              onClick={() => onSelectCue?.('picha-green')}
              style={{ cursor: onSelectCue ? 'pointer' : 'default' }}
            >
              <rect x="360" y="28" width="200" height="64" rx="12" className="wb-node-teal" />
              <text x="460" y="54" textAnchor="middle" className="font-bold text-[14px]">1. Kuuliza swali sahihi</text>
              <text x="460" y="74" textAnchor="middle" className="svg-muted text-[11px]">Problem framing (Kabla ya code)</text>

              <rect x="615" y="100" width="200" height="64" rx="12" className="wb-node-teal" />
              <text x="715" y="126" textAnchor="middle" className="font-bold text-[14px]">2. Fikra za takwimu</text>
              <text x="715" y="146" textAnchor="middle" className="svg-muted text-[11px]">p-value, CI, Effect size</text>

              <rect x="665" y="263" width="205" height="64" rx="12" className="wb-node-teal" />
              <text x="767" y="289" textAnchor="middle" className="font-bold text-[14px]">3. Kuelewa data</text>
              <text x="767" y="309" textAnchor="middle" className="svg-muted text-[11px]">Data literacy, ubora, mapengo</text>
            </g>

            <g
              opacity={!activeCueId || activeCueId === 'picha-blue' ? 1 : 0.4}
              onClick={() => onSelectCue?.('picha-blue')}
              style={{ cursor: onSelectCue ? 'pointer' : 'default' }}
            >
              <rect x="502" y="388" width="200" height="64" rx="12" className="wb-node-blue" />
              <text x="602" y="414" textAnchor="middle" className="font-bold text-[14px]">4. Kuona &amp; kuchora</text>
              <text x="602" y="434" textAnchor="middle" className="svg-muted text-[11px]">Chati safi (Sekunde 3)</text>

              <rect x="218" y="388" width="200" height="64" rx="12" className="wb-node-blue" />
              <text x="318" y="414" textAnchor="middle" className="font-bold text-[14px]">5. Kusimulia hadithi</text>
              <text x="318" y="434" textAnchor="middle" className="svg-muted text-[11px]">Storytelling &amp; Mapendekezo</text>
            </g>

            <g
              opacity={!activeCueId || activeCueId === 'picha-gold' ? 1 : 0.4}
              onClick={() => onSelectCue?.('picha-gold')}
              style={{ cursor: onSelectCue ? 'pointer' : 'default' }}
            >
              <rect x="50" y="263" width="205" height="64" rx="12" className="wb-node-gold" />
              <text x="152" y="289" textAnchor="middle" className="font-bold text-[14px]">6. Kujua fani/biashara</text>
              <text x="152" y="309" textAnchor="middle" className="svg-muted text-[11px]">Domain KPIs za sekta</text>

              <rect x="105" y="100" width="205" height="64" rx="12" className="wb-node-gold" />
              <text x="207" y="126" textAnchor="middle" className="font-bold text-[14px]">7. Maadili &amp; nidhamu</text>
              <text x="207" y="146" textAnchor="middle" className="svg-muted text-[11px]">Faragha, raw/clean, log</text>
            </g>

            <g
              opacity={!activeCueId || activeCueId === 'picha-tools' ? 1 : 0.4}
              onClick={() => onSelectCue?.('picha-tools')}
              style={{ cursor: onSelectCue ? 'pointer' : 'default' }}
            >
              <rect x="245" y="476" width="430" height="58" rx="12" className="wb-node-paper" strokeDasharray="7 5" />
              <text x="460" y="500" textAnchor="middle" className="font-bold text-[14px]">Zana (Gari): Excel → SQL → Power BI → Python</text>
              <text x="460" y="520" textAnchor="middle" className="svg-muted text-[11px]">Zana hubadilika; Nguzo 7 (S-T-D-O-H-F-M) ndizo dereva wa milele</text>
            </g>

            <text x="24" y="36" className="svg-hand text-[17px]" style={{ fill: 'var(--teal)' }}>kijani = kufikiri (1–3)</text>
            <text x="24" y="58" className="svg-hand text-[17px]" style={{ fill: 'var(--blue)' }}>buluu = kuwasilisha (4–5)</text>
            <text x="24" y="80" className="svg-hand text-[17px]" style={{ fill: 'var(--gold)' }}>njano = muktadha (6–7)</text>
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <Spot id="picha-myth" activeId={activeCueId} onSelect={onSelectCue} className="p-3.5 border-2 border-[var(--coral)] bg-[var(--coral-soft)]/55">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--coral)] mb-1">Dhana Potofu vs Ukweli</div>
            <p className="text-xs font-semibold mb-1">Potofu: &quot;Nijifunze Python kwanza, ndipo niwe analyst.&quot;</p>
            <p className="text-[11px] text-[var(--muted)]">Ukweli: Kampuni zinalipa kwa majibu sahihi ya biashara, si wingi wa code.</p>
          </Spot>
          <Spot id="picha-green" activeId={activeCueId} onSelect={onSelectCue} className="p-3.5 border-2 border-[var(--teal)] bg-[var(--teal-soft)]/55">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--teal)] mb-1">Kijani · Kufikiri (S-T-D)</div>
            <p className="text-xs font-semibold mb-1">1. Swali + 2. Takwimu + 3. Data</p>
            <p className="text-[11px] text-[var(--muted)]">Msingi wa uchambuzi sahihi kabla ya kufungua Excel au Python.</p>
          </Spot>
          <Spot id="picha-blue" activeId={activeCueId} onSelect={onSelectCue} className="p-3.5 border-2 border-[var(--blue)] bg-[var(--blue-soft)]/55">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--blue)] mb-1">Buluu · Kuwasilisha (O-H)</div>
            <p className="text-xs font-semibold mb-1">4. Kuona + 5. Hadithi</p>
            <p className="text-[11px] text-[var(--muted)]">Chati safi isiyodanganya na pendekezo linaloeleweka ndani ya sekunde 30.</p>
          </Spot>
          <Spot id="picha-gold" activeId={activeCueId} onSelect={onSelectCue} className="p-3.5 border-2 border-[var(--gold)] bg-[var(--gold-soft)]/55">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)] mb-1">Njano · Muktadha (F-M)</div>
            <p className="text-xs font-semibold mb-1">6. Biashara + 7. Maadili</p>
            <p className="text-[11px] text-[var(--muted)]">Kujua KPIs za sekta, kulinda faragha na kuandika cleaning log.</p>
          </Spot>
          <Spot id="picha-tools" activeId={activeCueId} onSelect={onSelectCue} className="p-3.5 border-2 border-[var(--fg)] bg-[var(--surface-alt)]">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--fg)] mb-1">Zana (Gari)</div>
            <p className="text-xs font-semibold mb-1">Excel, SQL, Power BI, Python</p>
            <p className="text-[11px] text-[var(--muted)]">Vyombo vya kutekeleza vinavyoongozwa na nguzo saba za akili.</p>
          </Spot>
        </div>
      </div>
    );
  }

  if (slideId === 'safari') {
    const stations = [
      { id: 'safari-s', letter: 'S', title: 'Swali', trap: 'Kuanza bila swali', out: 'Ukurasa 1: Swali & H₀', tasks: ['Andika swali moja wazi', 'Tambua uamuzi wa biashara', 'Weka H₀, H₁ na α mapema'], color: 'teal' },
      { id: 'safari-a1', letter: 'A', title: 'Angalia Data', trap: 'Kuamini data tu', out: 'Muhtasari: n, types, mapengo', tasks: ['Idadi ya rows & columns', 'Data types (tarehe, namba)', 'Soma data dictionary'], color: 'blue' },
      { id: 'safari-f', letter: 'F', title: 'Fanya Usafi', trap: 'Kufuta outlier halisi', out: 'Data safi + Cleaning Log', tasks: ['Shughulikia missing & duplicates', 'Chunguza outliers kabla ya kufuta', 'Andika Cleaning Log'], color: 'gold' },
      { id: 'safari-a2', letter: 'A', title: 'Analiza', trap: 'Test isiyo sahihi', out: 'p-value + Effect size + CI', tasks: ['EDA (summary + chati)', 'Kagua assumptions', 'Ripoti p, effect size & CI'], color: 'teal' },
      { id: 'safari-r', letter: 'R', title: 'Rudia & Hakiki', trap: 'Kutorudia code', out: 'Sensitivity & Code Rerun OK', tasks: ['Sensitivity analysis', 'Kokotoa kwa njia ya pili', 'Endesha upya kutoka raw'], color: 'blue' },
      { id: 'safari-i', letter: 'I', title: 'Isimulie', trap: 'Kudai causation ovyo', out: 'Ripoti + Pendekezo', tasks: ['Executive summary fupi', 'Chati 1 = ujumbe 1', 'Pendekezo la kutekelezeka'], color: 'gold' }
    ];

    const svgNodes = [
      { id: 'safari-s', x: 80, letter: 'S', title: 'Swali', sub: 'Swali & H₀', out: '→ Mpango (SAP)', trap: 'Kuanza bila swali', cls: 'wb-node-teal' },
      { id: 'safari-a1', x: 240, letter: 'A', title: 'Angalia data', sub: 'Rows, types, dict', out: '→ Summary ya awali', trap: 'Kuamini data tu', cls: 'wb-node-blue' },
      { id: 'safari-f', x: 400, letter: 'F', title: 'Fanya usafi', sub: 'Missing & outliers', out: '→ Clean + Log', trap: 'Kufuta outlier halisi', cls: 'wb-node-gold' },
      { id: 'safari-a2', x: 560, letter: 'A', title: 'Analiza', sub: 'EDA & test sahihi', out: '→ p, Effect & CI', trap: 'Test isiyo sahihi', cls: 'wb-node-teal' },
      { id: 'safari-r', x: 720, letter: 'R', title: 'Rudia & hakiki', sub: 'Sensitivity, rerun', out: '→ Uhakika 100%', trap: 'Kutorudia code', cls: 'wb-node-blue' },
      { id: 'safari-i', x: 880, letter: 'I', title: 'Isimulie', sub: 'Chati & hatua', out: '→ Ripoti & Hatua', trap: 'Kudai causation', cls: 'wb-node-gold' }
    ];

    return (
      <div className="space-y-5">
        <div className="wb-card-sm p-3 md:p-4 overflow-x-auto bg-[var(--surface-alt)]">
          <svg viewBox="0 0 960 410" className="w-full min-w-[740px] h-auto" role="img" aria-label="Mzunguko wa SAFARI na Mitego">
            {svgNodes.map((n, i) => {
              const active = !activeCueId || activeCueId === n.id;
              return (
                <g key={n.id} opacity={active ? 1 : 0.35} onClick={() => onSelectCue?.(n.id)} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
                  <rect x={n.x - 66} y={12} width={132} height={48} rx="9" className="wb-node-coral" />
                  <text x={n.x} y={30} textAnchor="middle" className="font-bold text-[10px]" style={{ fill: 'var(--coral)' }}>MTEGO</text>
                  <text x={n.x} y={47} textAnchor="middle" className="text-[11px] font-semibold">{n.trap}</text>
                  <line x1={n.x} y1={60} x2={n.x} y2={92} stroke="var(--coral)" strokeWidth="2.5" />
                  <polygon points={`${n.x - 5},88 ${n.x + 5},88 ${n.x},96`} fill="var(--coral)" />

                  <circle cx={n.x} cy={142} r={42} className={n.cls} />
                  <text x={n.x} y={154} textAnchor="middle" className="svg-title text-[32px]">{n.letter}</text>

                  {i < svgNodes.length - 1 && (
                    <g>
                      <line x1={n.x + 44} y1={142} x2={svgNodes[i + 1].x - 50} y2={142} stroke="var(--fg)" strokeWidth="2.5" />
                      <polygon points={`${svgNodes[i + 1].x - 52},137 ${svgNodes[i + 1].x - 52},147 ${svgNodes[i + 1].x - 43},142`} fill="var(--fg)" />
                    </g>
                  )}

                  <text x={n.x} y={208} textAnchor="middle" className="font-bold text-[14px]">{n.title}</text>
                  <text x={n.x} y={226} textAnchor="middle" className="svg-muted text-[11px]">{n.sub}</text>
                  <text x={n.x} y={244} textAnchor="middle" className="font-bold text-[10.5px]" style={{ fill: 'var(--teal)' }}>{n.out}</text>
                </g>
              );
            })}
            <path d="M880 260 C880 355 680 370 480 370 C280 370 80 355 80 265" fill="none" stroke="var(--fg)" strokeWidth="2.5" strokeDasharray="7 5" />
            <polygon points="75,269 85,269 80,259" fill="var(--fg)" />
            <text x="480" y="395" textAnchor="middle" className="svg-hand text-[20px]">Matokeo mazuri huzaa swali jipya, safari inaanza tena!</text>
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stations.map((st) => {
            const borderCls =
              st.color === 'teal'
                ? 'border-[var(--teal)] bg-[var(--teal-soft)]/35'
                : st.color === 'blue'
                ? 'border-[var(--blue)] bg-[var(--blue-soft)]/35'
                : 'border-[var(--gold)] bg-[var(--gold-soft)]/35';
            const badgeCls =
              st.color === 'teal'
                ? 'bg-[var(--teal)] text-white'
                : st.color === 'blue'
                ? 'bg-[var(--blue)] text-white'
                : 'bg-[var(--gold)] text-white';
            return (
              <Spot key={st.id} id={st.id} activeId={activeCueId} onSelect={onSelectCue} className={`p-4 border-2 ${borderCls}`}>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-10 h-10 rounded-lg border-2 border-[var(--fg)] font-display font-extrabold text-xl grid place-items-center ${badgeCls}`}>
                      {st.letter}
                    </span>
                    <div>
                      <h4 className="font-bold text-base leading-tight">{st.title}</h4>
                      <span className="text-xs font-semibold text-[var(--coral)]">Mtego: {st.trap}</span>
                    </div>
                  </div>
                </div>
                <ul className="space-y-1 text-sm text-[var(--fg)] pl-4 list-disc mb-2">
                  {st.tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="text-xs font-bold text-[var(--teal)] border-t border-[var(--line)] pt-1.5">
                  Zao (Deliverable): {st.out}
                </div>
              </Spot>
            );
          })}
        </div>

        <div className="wb-card-sm p-4 bg-[var(--surface-alt)]">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <h4 className="font-bold text-sm">Mfano Halisi wa Hatua F (Fanya Usafi): Daftari la Mauzo Kariakoo / Dodoma</h4>
            <span className="font-hand text-lg text-[var(--teal)]">Usifute raw data — tengeneza nakala safi!</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono-code">
            <div className="p-3 rounded-lg border border-[var(--coral)] bg-[var(--coral-soft)]/35">
              <div className="font-sans font-bold text-[var(--coral)] mb-2 flex items-center gap-1.5">
                <X className="w-4 h-4" /> Data Chafu (Raw Data)
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--line)]">
                    <th className="py-1">Tarehe</th><th>Bidhaa</th><th>Kiasi (TZS)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="py-1">12/05/26</td><td>mchele </td><td className="text-[var(--coral)] font-bold">2,000 (kosa?)</td></tr>
                  <tr><td className="py-1">12/05/26</td><td>mchele </td><td className="text-[var(--coral)] font-bold">2,000 (duplicate!)</td></tr>
                  <tr><td className="py-1">13-May</td><td>Mahindi</td><td className="text-[var(--coral)] font-bold">NULL</td></tr>
                </tbody>
              </table>
            </div>
            <div className="p-3 rounded-lg border border-[var(--teal)] bg-[var(--teal-soft)]/35">
              <div className="font-sans font-bold text-[var(--teal)] mb-2 flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Data Safi (Clean Data + Log)
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--line)]">
                    <th className="py-1">Tarehe</th><th>Bidhaa</th><th>Kiasi (TZS)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="py-1">2026-05-12</td><td>Mchele</td><td className="text-[var(--teal)] font-bold">20,000</td></tr>
                  <tr><td className="py-1">2026-05-13</td><td>Mahindi</td><td className="text-[var(--teal)] font-bold">18,500 (imehakikiwa)</td></tr>
                  <tr><td className="py-1 text-[var(--muted)]" colSpan={3}>Log: Tarehe ISO, nakala 1 imeondolewa, bei ya Mchele imethibitishwa.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slideId === 'ngazi-12') {
    const steps = [
      { id: 'ngazi-step-1', wk: 'Wiki 1–2', name: 'Misingi ya Data', line1: 'Aina za data & swali', line2: 'Mean, Median & SD', y: 245, h: 105, cls: 'wb-node-teal' },
      { id: 'ngazi-step-1', wk: 'Wiki 3–4', name: 'Excel', line1: 'TRIM, XLOOKUP & SUMIFS', line2: 'Pivot Tables & Chati', y: 202, h: 148, cls: 'wb-node-blue' },
      { id: 'ngazi-step-2', wk: 'Wiki 5–6', name: 'SQL', line1: 'SELECT, WHERE, JOINs', line2: 'GROUP BY, CTE & Window', y: 159, h: 191, cls: 'wb-node-gold' },
      { id: 'ngazi-step-2', wk: 'Wiki 7–8', name: 'Takwimu', line1: 'Hypothesis tests, p-value', line2: 'Effect size & 95% CI', y: 116, h: 234, cls: 'wb-node-teal' },
      { id: 'ngazi-step-3', wk: 'Wiki 9–10', name: 'Power BI / Viz', line1: 'Power Query ETL & Star', line2: 'DAX & Z-Pattern Dashboard', y: 73, h: 277, cls: 'wb-node-blue' },
      { id: 'ngazi-step-3', wk: 'Wiki 11–12', name: 'Mradi Kamili', line1: 'SAFARI kamili & GitHub', line2: 'Kisha Python & Pandas!', y: 30, h: 320, cls: 'wb-node-gold' }
    ];

    const methods = [
      { num: '1', title: 'Chora kwa Mkono', desc: 'Chora ramani, SAFARI na ngazi kwenye daftari bila kuangalia.' },
      { num: '2', title: 'Vifupi (Mnemonics)', desc: 'SAFARI kwa hatua; S-T-D-O-H-F-M kwa nguzo saba.' },
      { num: '3', title: 'Fundisha Tena', desc: 'Eleza ulichojifunza kwa rafiki kwa dakika 5 bila kusoma.' },
      { num: '4', title: 'Rudia kwa Vipindi', desc: 'Siku ya 1, 3, 7, na 14 — dakika 30 kila siku.' },
      { num: '5', title: 'Jenga Mradi Halisi', desc: 'Kosa unalolitatua kwenye data chafu linabaki akilini milele.' }
    ];

    return (
      <div className="space-y-5">
        <div className="wb-card-sm p-3 md:p-4 overflow-x-auto bg-[var(--surface-alt)]">
          <svg viewBox="0 0 960 370" className="w-full min-w-[740px] h-auto" role="img" aria-label="Ngazi ya Wiki 12">
            <line x1="20" y1="350" x2="940" y2="350" stroke="var(--fg)" strokeWidth="2.5" />
            {steps.map((s, idx) => {
              const x = 25 + idx * 152;
              const active = !activeCueId || activeCueId === s.id;
              return (
                <g key={s.wk} opacity={active ? 1 : 0.35} onClick={() => onSelectCue?.(s.id)} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
                  <rect x={x} y={s.y} width={148} height={s.h} rx="8" className={s.cls} />
                  <text x={x + 10} y={s.y + 21} className="font-bold text-[12px]">{s.wk}</text>
                  <text x={x + 10} y={s.y + 42} className="svg-title text-[14.5px]">{s.name}</text>
                  <text x={x + 10} y={s.y + 62} className="svg-muted text-[10.5px]">{s.line1}</text>
                  <text x={x + 10} y={s.y + 78} className="svg-muted text-[10.5px]">{s.line2}</text>
                </g>
              );
            })}
            <line x1="859" y1="30" x2="859" y2="4" stroke="var(--fg)" strokeWidth="2" />
            <polygon points="859,4 906,12 859,22" fill="var(--coral)" stroke="var(--fg)" strokeWidth="1.5" />
            <text x="580" y="24" className="svg-hand text-[19px]">Kisha: Python, Git &amp; Fani yako</text>
            <text x="52" y="228" className="svg-hand text-[20px]" style={{ fill: 'var(--coral)' }}>Anza hapa!</text>
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {steps.map((s, idx) => (
            <Spot key={idx} id={s.id} activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wide text-[var(--teal)]">{s.wk}</span>
                <span className="font-mono-code text-xs font-bold text-[var(--muted)]">Hatua {idx + 1}/6</span>
              </div>
              <h4 className="font-bold text-base mb-1">{s.name}</h4>
              <p className="text-xs text-[var(--muted)]">{s.line1} · {s.line2}</p>
            </Spot>
          ))}
        </div>

        <Spot id="ngazi-memory" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--fg)] bg-[var(--surface-alt)]">
          <h4 className="font-bold text-base mb-3">Mbinu 5 za Kukumbuka Kila Kitu (Bila Kusahau)</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {methods.map((m) => (
              <div key={m.num} className="p-3 rounded-lg border border-[var(--line)] bg-[var(--surface)]">
                <div className="font-display font-extrabold text-lg text-[var(--coral)] mb-1">0{m.num}</div>
                <div className="font-bold text-sm mb-1">{m.title}</div>
                <p className="text-xs text-[var(--muted)]">{m.desc}</p>
              </div>
            ))}
          </div>
        </Spot>
      </div>
    );
  }

  if (slideId === 'nguzo-1-swali') {
    const levels = [
      { id: 'funnel-1', w: 'w-full', bg: 'bg-[var(--coral-soft)] border-[var(--coral)]', title: '1. Tatizo la Biashara (Kubwa, halipimiki)', ex: '"Mauzo yanashuka na hatujui kwa nini."' },
      { id: 'funnel-2', w: 'w-[90%] mx-auto', bg: 'bg-[var(--teal-soft)] border-[var(--teal)]', title: '2. Swali la Data (SMART: Mahali + Kipimo + Muda)', ex: '"Wastani wa mauzo ya wiki Dodoma ulishuka kiasi gani kati ya Q2 na Q3?"' },
      { id: 'funnel-3', w: 'w-[78%] mx-auto', bg: 'bg-[var(--blue-soft)] border-[var(--blue)]', title: '3. Metric & KPI Dictionary (Fasili Moja)', ex: 'Net Revenue = Bei × Idadi − Punguzo · Active Customer = Nunua ≤ siku 30.' },
      { id: 'funnel-4', w: 'w-[66%] mx-auto', bg: 'bg-[var(--gold-soft)] border-[var(--gold)]', title: '4. Uamuzi wa Kuchukua Hatua', ex: 'Tuongeze matangazo Mkoa wa Dodoma au tubadilishe bei?' }
    ];

    return (
      <div className="space-y-4">
        <div className="wb-card-sm p-3 md:p-4 overflow-x-auto bg-[var(--surface-alt)]">
          <svg viewBox="0 0 920 330" className="w-full min-w-[680px] h-auto" role="img" aria-label="Funeli ya kuchuja tatizo hadi uamuzi">
            <text x="460" y="24" textAnchor="middle" className="svg-hand text-[20px]">Chuja tatizo pana liwe swali linalopimika na uamuzi wa pesa!</text>

            <g opacity={!activeCueId || activeCueId === 'funnel-1' ? 1 : 0.35} onClick={() => onSelectCue?.('funnel-1')} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
              <polygon points="70,40 850,40 800,104 120,104" className="wb-node-coral" />
              <text x="460" y="66" textAnchor="middle" className="font-bold text-[14px]">1. Tatizo la Biashara: &quot;Mauzo yanashuka na hatujui kwa nini&quot;</text>
              <text x="460" y="88" textAnchor="middle" className="svg-muted text-[11.5px]">Bado ni pana mno — huwezi kulijibu kwa SQL au Excel moja kwa moja ❌</text>
            </g>

            <g opacity={!activeCueId || activeCueId === 'funnel-2' ? 1 : 0.35} onClick={() => onSelectCue?.('funnel-2')} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
              <polygon points="128,112 792,112 742,176 178,176" className="wb-node-teal" />
              <text x="460" y="138" textAnchor="middle" className="font-bold text-[14px]">2. Swali la Data (SMART): Mahali (Dodoma) + Kipimo (TZS) + Muda (Q2 vs Q3)</text>
              <text x="460" y="160" textAnchor="middle" className="svg-muted text-[11.5px]">Specific · Measurable · Achievable · Relevant · Time-bound ✓</text>
            </g>

            <g opacity={!activeCueId || activeCueId === 'funnel-3' ? 1 : 0.35} onClick={() => onSelectCue?.('funnel-3')} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
              <polygon points="186,184 734,184 684,248 236,248" className="wb-node-blue" />
              <text x="460" y="210" textAnchor="middle" className="font-bold text-[14px]">3. KPI Dictionary: Net Revenue = Bei × Idadi − Punguzo</text>
              <text x="460" y="232" textAnchor="middle" className="svg-muted text-[11.5px]">Idara zote zitumie tafsiri moja (mf. Mteja hai = aliyenunua ndani ya siku 30)</text>
            </g>

            <g opacity={!activeCueId || activeCueId === 'funnel-4' ? 1 : 0.35} onClick={() => onSelectCue?.('funnel-4')} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
              <polygon points="244,256 676,256 626,318 294,318" className="wb-node-gold" />
              <text x="460" y="282" textAnchor="middle" className="font-bold text-[14px]">4. Uamuzi wa Hatua (Actionable Decision)</text>
              <text x="460" y="303" textAnchor="middle" className="svg-muted text-[11.5px]">Ongeza matangazo Dodoma au badili bei kabla ya msimu ujao!</text>
            </g>
          </svg>
        </div>

        <div className="space-y-2.5">
          {levels.map((lv) => (
            <Spot key={lv.id} id={lv.id} activeId={activeCueId} onSelect={onSelectCue} className={`${lv.w} p-4 border-2 ${lv.bg}`}>
              <div className="font-bold text-sm mb-1">{lv.title}</div>
              <p className="text-sm text-[var(--fg)]">{lv.ex}</p>
            </Spot>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-alt)]">
            <h4 className="font-bold text-[var(--teal)] mb-1">Kanuni ya SMART</h4>
            <p className="text-xs text-[var(--muted)]">Specific · Measurable · Achievable · Relevant · Time-bound.</p>
          </div>
          <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-alt)]">
            <h4 className="font-bold text-[var(--blue)] mb-1">Fafanua Metric (KPI Dictionary)</h4>
            <p className="text-xs text-[var(--muted)]">&quot;Mteja hai&quot; ni nani? Aliyenunua ndani ya siku 30? Revenue ni kabla au baada ya punguzo/VAT? Andika fasili moja tu.</p>
          </div>
          <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-alt)]">
            <h4 className="font-bold text-[var(--coral)] mb-1">Epuka (HARKing)</h4>
            <p className="text-xs text-[var(--muted)]">Kubadilisha swali baada ya kuona matokeo ili kupata unachotaka.</p>
          </div>
        </div>
      </div>
    );
  }

  if (slideId === 'nguzo-2-takwimu') {
    const mean = Math.round(salaries.reduce((a, b) => a + b, 0) / salaries.length);
    const sorted = [...salaries].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 !== 0 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
    const hasOutlier = salaries.some((s) => s > 2000000);

    return (
      <div className="space-y-5">
        <div className="wb-card-sm p-3 md:p-4 overflow-x-auto bg-[var(--surface-alt)]">
          <svg viewBox="0 0 900 280" className="w-full min-w-[640px] h-auto" role="img" aria-label="Mkunjo wa Normal Distribution na p-value">
            <path d="M646 215 L646 190 L666 199 L686 205 L716 210 L756 213 L800 215 Z" className="wb-node-coral" opacity={activeCueId === 'stats-tails' || !activeCueId ? 1 : 0.4} />
            <path d="M100 215 L144 213 L184 210 L214 205 L234 199 L254 190 L254 215 Z" className="wb-node-coral" opacity={activeCueId === 'stats-tails' || !activeCueId ? 1 : 0.4} />
            <path d="M100 215 Q200 212 260 185 T360 100 Q450 25 540 100 T640 185 Q700 212 800 215" fill="none" stroke="var(--fg)" strokeWidth="3" />
            <line x1="70" y1="215" x2="830" y2="215" stroke="var(--fg)" strokeWidth="2.5" />
            <line x1="690" y1="215" x2="690" y2="140" stroke="var(--coral)" strokeWidth="2.5" strokeDasharray="5 4" />
            <circle cx="690" cy="140" r="7" fill="var(--coral)" />
            <text x="690" y="124" textAnchor="middle" className="font-bold text-[13px]" style={{ fill: 'var(--coral)' }}>Matokeo yako (z = +2.4)</text>
            <text x="450" y="128" textAnchor="middle" className="font-bold text-[14px]">95% ya matokeo ya kawaida</text>
            <text x="450" y="146" textAnchor="middle" className="svg-muted text-[12px]">Ikiwa H₀ ni kweli (hakuna tofauti)</text>
            <text x="175" y="182" textAnchor="middle" className="svg-muted text-[12px]">2.5%</text>
            <text x="735" y="182" textAnchor="middle" className="svg-muted text-[12px]">2.5%</text>
            <text x="254" y="236" textAnchor="middle" className="svg-muted font-mono-code text-[12px]">-1.96</text>
            <text x="450" y="236" textAnchor="middle" className="svg-muted font-mono-code text-[12px]">0</text>
            <text x="646" y="236" textAnchor="middle" className="svg-muted font-mono-code text-[12px]">+1.96</text>
            <text x="450" y="264" textAnchor="middle" className="svg-hand text-[19px]">
              p-value = eneo la mikia lililo nje ya matokeo yako. Dogo (&lt; 0.05) = nadra kutokea kwa bahati!
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <Spot id="stats-center" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--teal)] bg-[var(--teal-soft)]/35">
            <h4 className="font-bold text-sm mb-1">1. Eneo la Kati (95% · H₀)</h4>
            <p className="text-xs text-[var(--muted)]">Matokeo yakianguka hapa, huenda ni mabadiliko ya kawaida ya sampuli — bado hatuna ushahidi wa kutosha kukataa H₀.</p>
          </Spot>
          <Spot id="stats-tails" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--coral)] bg-[var(--coral-soft)]/35">
            <h4 className="font-bold text-sm mb-1">2. Mikia ya p-value (&lt; 0.05)</h4>
            <p className="text-xs text-[var(--muted)]">Nukta ikianguka kwenye mkia mwekundu, ni nadra sana kutokea kwa bahati. Tahadhari: p-hacking hairuhusiwi!</p>
          </Spot>
          <Spot id="stats-effect" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--blue)] bg-[var(--blue-soft)]/35 space-y-2">
            <h4 className="font-bold text-sm">3. Effect Size &amp; 95% Confidence Interval</h4>
            <svg viewBox="0 0 280 68" className="w-full h-14 bg-[var(--surface)] rounded-lg border border-[var(--line)]">
              <line x1="20" y1="36" x2="260" y2="36" stroke="var(--line)" strokeWidth="2" />
              <line x1="72" y1="12" x2="72" y2="54" stroke="var(--coral)" strokeWidth="2" strokeDasharray="3 3" />
              <text x="72" y="64" textAnchor="middle" className="svg-muted text-[9px]">0 (Hakuna tofauti)</text>
              <line x1="125" y1="36" x2="235" y2="36" stroke="var(--teal)" strokeWidth="4" />
              <line x1="125" y1="28" x2="125" y2="44" stroke="var(--teal)" strokeWidth="2.5" />
              <line x1="235" y1="28" x2="235" y2="44" stroke="var(--teal)" strokeWidth="2.5" />
              <circle cx="180" cy="36" r="5" fill="var(--teal)" stroke="var(--fg)" strokeWidth="1.5" />
              <text x="180" y="20" textAnchor="middle" className="font-bold text-[10px]" style={{ fill: 'var(--teal)' }}>+12% [95% CI: +5% .. +19%]</text>
            </svg>
            <p className="text-xs text-[var(--muted)]">p-value haielezi ukubwa wa faida. Ripoti Effect Size (Cohen&apos;s d, r) + 95% CI.</p>
          </Spot>
        </div>

        <Spot id="stats-sandbox" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div>
              <h4 className="font-bold text-sm">Jaribio Hai: Angalia Outlier Anavyovuta Mean vs Median</h4>
              <p className="text-xs text-[var(--muted)]">Mishahara ya wafanyakazi (TZS): {salaries.map((v) => v.toLocaleString()).join(' · ')}</p>
            </div>
            <div className="flex items-center gap-2">
              {!hasOutlier ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSalaries([...salaries, 50000000]);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-[var(--fg)] bg-[var(--coral)] text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Ongeza Bilionea (TZS 50M)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSalaries([500000, 550000, 600000, 650000, 700000]);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-[var(--fg)] bg-[var(--surface)] text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Rudisha Kawaida
                </button>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 font-mono-code">
            <div className={`p-3 rounded-lg border ${hasOutlier ? 'border-[var(--coral)] bg-[var(--coral-soft)]/40' : 'border-[var(--line)] bg-[var(--surface)]'}`}>
              <div className="text-xs font-sans text-[var(--muted)]">Mean (Wastani)</div>
              <div className="text-lg font-bold">TZS {mean.toLocaleString()}</div>
              {hasOutlier && <div className="text-[11px] font-sans text-[var(--coral)] font-semibold">Imedanganywa na outlier mmoja!</div>}
            </div>
            <div className="p-3 rounded-lg border border-[var(--teal)] bg-[var(--teal-soft)]/40">
              <div className="text-xs font-sans text-[var(--muted)]">Median (Namba ya Kati)</div>
              <div className="text-lg font-bold">TZS {median.toLocaleString()}</div>
              <div className="text-[11px] font-sans text-[var(--teal)] font-semibold">Imebaki imara na ya ukweli!</div>
            </div>
          </div>
        </Spot>
      </div>
    );
  }

  if (slideId === 'nguzo-3-data') {
    const scales = [
      { id: 'scale-nominal', name: '1. Nominal', ex: 'Mkoa, Jinsia, Namba ya Jezi', math: 'Kuhesabu, Mode', test: 'Chi-square / Fisher', y: 145, h: 100, cls: 'wb-node-teal' },
      { id: 'scale-ordinal', name: '2. Ordinal', ex: 'Elimu, Daraja, Likert (1–5)', math: 'Kupanga, Median', test: 'Mann-Whitney, Spearman', y: 115, h: 130, cls: 'wb-node-blue' },
      { id: 'scale-interval', name: '3. Interval', ex: 'Joto (°C), Alama za Mtihani', math: 'Kutoa, Mean, SD', test: 't-test, ANOVA, Pearson', y: 85, h: 160, cls: 'wb-node-gold' },
      { id: 'scale-ratio', name: '4. Ratio', ex: 'Kipato (TZS), Umri, Mauzo', math: 'Kugawanya, Uwiano (Zero halisi)', test: 'Hesabu zote zinaruhusiwa', y: 55, h: 190, cls: 'wb-node-teal' }
    ];

    return (
      <div className="space-y-5">
        <div className="wb-card-sm p-3 md:p-4 overflow-x-auto bg-[var(--surface-alt)]">
          <svg viewBox="0 0 900 260" className="w-full min-w-[660px] h-auto" role="img" aria-label="Ngazi 4 za vipimo vya data">
            <line x1="30" y1="30" x2="855" y2="30" stroke="var(--fg)" strokeWidth="2.5" />
            <polygon points="852,25 852,35 864,30" fill="var(--fg)" />
            <text x="36" y="22" className="svg-hand text-[19px]">Uwezo wa hisabati na tests unaongezeka →</text>
            {scales.map((sc, idx) => {
              const x = 20 + idx * 220;
              const active = !activeCueId || activeCueId === sc.id;
              return (
                <g key={sc.id} opacity={active ? 1 : 0.35} onClick={() => onSelectCue?.(sc.id)} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
                  <rect x={x} y={sc.y} width={205} height={sc.h} rx="10" className={sc.cls} />
                  <text x={x + 12} y={sc.y + 24} className="svg-title text-[15px]">{sc.name}</text>
                  <text x={x + 12} y={sc.y + 44} className="svg-muted text-[11px]">{sc.ex}</text>
                  <text x={x + 12} y={sc.y + 66} className="font-bold text-[11.5px]">{sc.math}</text>
                  <text x={x + 12} y={sc.y + 84} className="svg-muted text-[10.5px]">{sc.test}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {scales.map((sc) => (
            <Spot key={sc.id} id={sc.id} activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)]">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--teal)] mb-1">{sc.name}</div>
              <p className="text-sm font-semibold mb-2">{sc.ex}</p>
              <div className="text-xs text-[var(--muted)] space-y-1 border-t border-[var(--line)] pt-2">
                <div><b>Hesabu:</b> {sc.math}</div>
                <div><b>Test:</b> {sc.test}</div>
              </div>
            </Spot>
          ))}
        </div>

        <Spot id="scale-ratio" activeId={activeCueId} onSelect={onSelectCue} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-1">
          <div className="p-4 rounded-xl border-2 border-[var(--line)] bg-[var(--surface-alt)] space-y-2">
            <h4 className="font-bold text-sm">Aina 3 za Missing Data (Mapengo)</h4>
            <div className="grid grid-cols-3 gap-1.5 text-center font-mono-code text-[10px]">
              <div className="p-1.5 rounded bg-[var(--teal-soft)] border border-[var(--teal)]"><b>MCAR</b><br />Bahati tu</div>
              <div className="p-1.5 rounded bg-[var(--blue-soft)] border border-[var(--blue)]"><b>MAR</b><br />Kwa Kigezo</div>
              <div className="p-1.5 rounded bg-[var(--coral-soft)] border border-[var(--coral)]"><b>MNAR</b><br />Siri/Ficho</div>
            </div>
            <ul className="text-xs space-y-1 text-[var(--muted)]">
              <li><b>MCAR:</b> Mtandao ulikatika kwa bahati mbaya.</li>
              <li><b>MAR:</b> Vijana hawakujaza kipato kuliko wazee.</li>
              <li><b>MNAR:</b> Matajiri wameficha kipato — ukifuta unaharibu ukweli!</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl border-2 border-[var(--line)] bg-[var(--surface-alt)] space-y-2">
            <h4 className="font-bold text-sm">Sampling &amp; Survivorship Bias</h4>
            <svg viewBox="0 0 260 56" className="w-full h-14 bg-[var(--surface)] rounded-lg border border-[var(--line)]">
              <circle cx="48" cy="28" r="18" className="wb-node-teal" />
              <text x="48" y="32" textAnchor="middle" className="font-bold text-[9.5px]">Waliopo</text>
              <line x1="72" y1="28" x2="108" y2="28" stroke="var(--coral)" strokeWidth="2" strokeDasharray="3 2" />
              <rect x="112" y="10" width="136" height="36" rx="6" className="wb-node-coral" />
              <text x="180" y="25" textAnchor="middle" className="font-bold text-[9.5px]">Walioondoka / Kufungwa</text>
              <text x="180" y="39" textAnchor="middle" className="svg-muted text-[9px]">Usiwasahau kwenye sampuli!</text>
            </svg>
            <p className="text-xs text-[var(--muted)]"><b>Selection &amp; Survivorship Bias:</b> Ukihoji wateja dukani au biashara hai pekee, unapotea sababu za walioshindwa!</p>
          </div>
          <div className="p-4 rounded-xl border-2 border-[var(--line)] bg-[var(--surface-alt)] space-y-2">
            <h4 className="font-bold text-sm">Data Dictionary &amp; Outliers</h4>
            <div className="p-2 rounded bg-[var(--surface)] border border-[var(--line)] font-mono-code text-[10.5px]">
              <b>column:</b> mauzo_tzs | <b>unit:</b> TZS | <b>min:</b> 0
            </div>
            <p className="text-xs text-[var(--muted)]">Andika maana, unit, na mipaka halali ya kila column.</p>
            <p className="text-xs font-semibold text-[var(--coral)]">Chunguza outlier kwa njia 2 (IQR &amp; Z-score) kabla ya kuamua kufuta au kubakiza!</p>
          </div>
        </Spot>
      </div>
    );
  }

  if (slideId === 'nguzo-4-visual') {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <Spot id="viz-bar" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)]">
            <svg viewBox="0 0 180 96" className="w-full h-24 mb-2">
              <line x1="20" y1="10" x2="20" y2="80" stroke="var(--fg)" strokeWidth="2" />
              <line x1="20" y1="80" x2="170" y2="80" stroke="var(--fg)" strokeWidth="2" />
              <text x="8" y="83" className="font-mono-code text-[9px]">0</text>
              <rect x="30" y="18" width="24" height="62" className="wb-node-teal" />
              <rect x="65" y="36" width="24" height="44" className="wb-node-blue" />
              <rect x="100" y="50" width="24" height="30" className="wb-node-blue" />
              <rect x="135" y="64" width="24" height="16" className="wb-node-blue" />
              <text x="95" y="92" textAnchor="middle" className="svg-muted text-[9px]">Imepangwa (Kubwa → Ndogo)</text>
            </svg>
            <h4 className="font-bold text-sm">Kipi ni kikubwa?</h4>
            <p className="text-xs text-[var(--teal)] font-semibold">Bar Chart (iliyopangwa, ianze 0)</p>
          </Spot>

          <Spot id="viz-line" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)]">
            <svg viewBox="0 0 180 96" className="w-full h-24 mb-2">
              <line x1="20" y1="10" x2="20" y2="80" stroke="var(--fg)" strokeWidth="2" />
              <line x1="20" y1="80" x2="170" y2="80" stroke="var(--fg)" strokeWidth="2" />
              <polyline points="28,66 60,52 92,58 124,30 156,20" fill="none" stroke="var(--teal)" strokeWidth="3" />
              <circle cx="156" cy="20" r="4.5" fill="var(--coral)" />
              <text x="150" y="14" textAnchor="end" className="font-bold text-[9px]" style={{ fill: 'var(--coral)' }}>+24%</text>
              <text x="95" y="92" textAnchor="middle" className="svg-muted text-[9px]">Jan → Mei (Muda)</text>
            </svg>
            <h4 className="font-bold text-sm">Imebadilikaje?</h4>
            <p className="text-xs text-[var(--teal)] font-semibold">Line Chart (mwenendo kwa muda)</p>
          </Spot>

          <Spot id="viz-scatter-hist" activeId={activeCueId} onSelect={onSelectCue} className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 wb-card-sm bg-[var(--surface-alt)]">
              <svg viewBox="0 0 180 96" className="w-full h-24 mb-2">
                <line x1="20" y1="10" x2="20" y2="80" stroke="var(--fg)" strokeWidth="2" />
                <line x1="20" y1="80" x2="170" y2="80" stroke="var(--fg)" strokeWidth="2" />
                <line x1="28" y1="70" x2="160" y2="18" stroke="var(--muted)" strokeDasharray="4 3" strokeWidth="1.5" />
                <circle cx="34" cy="66" r="3.5" fill="var(--blue)" />
                <circle cx="56" cy="54" r="3.5" fill="var(--blue)" />
                <circle cx="80" cy="48" r="3.5" fill="var(--blue)" />
                <circle cx="105" cy="36" r="3.5" fill="var(--blue)" />
                <circle cx="132" cy="28" r="3.5" fill="var(--blue)" />
                <circle cx="152" cy="20" r="3.5" fill="var(--blue)" />
                <text x="95" y="92" textAnchor="middle" className="svg-muted text-[9px]">Kigezo X vs Y (+ Trend line)</text>
              </svg>
              <h4 className="font-bold text-sm">Vinahusiana?</h4>
              <p className="text-xs text-[var(--teal)] font-semibold">Scatter Plot + Trend line</p>
            </div>

            <div className="p-4 wb-card-sm bg-[var(--surface-alt)]">
              <svg viewBox="0 0 180 96" className="w-full h-24 mb-2">
                <line x1="20" y1="10" x2="20" y2="80" stroke="var(--fg)" strokeWidth="2" />
                <line x1="20" y1="80" x2="170" y2="80" stroke="var(--fg)" strokeWidth="2" />
                <rect x="28" y="64" width="20" height="16" className="wb-node-gold" />
                <rect x="48" y="42" width="20" height="38" className="wb-node-gold" />
                <rect x="68" y="20" width="20" height="60" className="wb-node-gold" />
                <rect x="88" y="34" width="20" height="46" className="wb-node-gold" />
                <rect x="108" y="54" width="20" height="26" className="wb-node-gold" />
                <rect x="128" y="68" width="20" height="12" className="wb-node-gold" />
                <text x="95" y="92" textAnchor="middle" className="svg-muted text-[9px]">Vikapu vya thamani (Skewness)</text>
              </svg>
              <h4 className="font-bold text-sm">Imetawanyikaje?</h4>
              <p className="text-xs text-[var(--teal)] font-semibold">Histogram / Boxplot</p>
            </div>
          </Spot>
        </div>

        <Spot id="viz-makeover" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)] space-y-3">
          <h4 className="font-bold text-sm">Mtindo wa Data With Baraa: Chati Mbaya vs Chati Bora (Sekunde 3 Tu!)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl border border-[var(--coral)] bg-[var(--coral-soft)]/35 space-y-2">
              <div className="font-bold text-[var(--coral)] flex items-center gap-1.5">
                <X className="w-4 h-4" /> Chati Mbaya (Inadanganya Macho)
              </div>
              <svg viewBox="0 0 280 110" className="w-full h-24 bg-[var(--surface)] rounded-lg border border-[var(--line)]">
                <text x="140" y="16" textAnchor="middle" className="font-bold text-[10px]">Mauzo 2026 (Kichwa Butu ❌)</text>
                <line x1="34" y1="24" x2="34" y2="90" stroke="var(--fg)" strokeWidth="1.5" />
                <line x1="34" y1="90" x2="260" y2="90" stroke="var(--fg)" strokeWidth="1.5" />
                <text x="6" y="92" className="font-mono-code text-[8.5px]" style={{ fill: 'var(--coral)' }}>90%❌</text>
                <rect x="50" y="30" width="32" height="60" fill="#e11d48" />
                <rect x="102" y="42" width="32" height="48" fill="#f59e0b" />
                <rect x="154" y="65" width="32" height="25" fill="#10b981" />
                <rect x="206" y="80" width="32" height="10" fill="#6366f1" />
                <text x="140" y="104" textAnchor="middle" className="svg-muted text-[8.5px]">Axis haikuanza 0! Rangi za kelele + Pie ya vipande 12</text>
              </svg>
              <ul className="space-y-1 text-[var(--muted)] list-disc pl-4">
                <li>Kukata axis ya bar chart (inaonyesha tofauti ndogo kama kubwa!)</li>
                <li>Pie chart ya vipande vingi, 3D, na rangi za rainbow zisizo na ujumbe</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--teal)] bg-[var(--teal-soft)]/35 space-y-2">
              <div className="font-bold text-[var(--teal)] flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Chati Bora (Baraa Standard)
              </div>
              <svg viewBox="0 0 280 110" className="w-full h-24 bg-[var(--surface)] rounded-lg border border-[var(--line)]">
                <text x="140" y="16" textAnchor="middle" className="font-bold text-[10px]" style={{ fill: 'var(--teal)' }}>Mwanza ilishuka 18% baada ya Machi ✓</text>
                <line x1="34" y1="24" x2="34" y2="90" stroke="var(--fg)" strokeWidth="1.5" />
                <line x1="34" y1="90" x2="260" y2="90" stroke="var(--fg)" strokeWidth="1.5" />
                <text x="16" y="92" className="font-mono-code text-[9px]">0%</text>
                <rect x="50" y="34" width="32" height="56" fill="#cbd5e1" stroke="var(--fg)" strokeWidth="1" />
                <rect x="102" y="38" width="32" height="52" fill="#cbd5e1" stroke="var(--fg)" strokeWidth="1" />
                <rect x="154" y="42" width="32" height="48" fill="#cbd5e1" stroke="var(--fg)" strokeWidth="1" />
                <rect x="206" y="60" width="32" height="30" className="wb-node-coral" />
                <text x="222" y="54" textAnchor="middle" className="font-bold text-[9px]" style={{ fill: 'var(--coral)' }}>-18%</text>
                <text x="140" y="104" textAnchor="middle" className="svg-muted text-[8.5px]">Chanzo: Mauzo Q1–Q2 (TZS) · Colorblind-safe</text>
              </svg>
              <ul className="space-y-1 text-[var(--fg)] list-disc pl-4">
                <li>Kichwa kiseme matokeo moja kwa moja; rangi moja ya kuvuta jicho</li>
                <li>Colorblind-safe, desimali sawa, na chanzo cha data chini</li>
              </ul>
            </div>
          </div>
        </Spot>
      </div>
    );
  }

  if (slideId === 'nguzo-5-6-7') {
    return (
      <div className="space-y-5">
        <Spot id="story-arc" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)] overflow-x-auto">
          <div className="font-bold text-sm mb-2">Nguzo 5 · Mkunjo wa Hadithi (Anza na Executive Summary ya Sekunde 30)</div>
          <svg viewBox="0 0 860 215" className="w-full min-w-[600px] h-auto">
            <path d="M55 160 C160 160 210 110 315 105 S490 35 570 45 S720 115 805 85" fill="none" stroke="var(--teal)" strokeWidth="3.5" />
            <circle cx="55" cy="160" r="10" className="wb-node-gold" />
            <circle cx="315" cy="105" r="10" className="wb-node-coral" />
            <circle cx="570" cy="45" r="10" className="wb-node-teal" />
            <circle cx="805" cy="85" r="10" className="wb-node-blue" />
            <text x="55" y="138" textAnchor="middle" className="font-bold text-[13px]">1. Muktadha</text>
            <text x="55" y="185" textAnchor="middle" className="svg-muted text-[11px]">Tulikuwa wapi?</text>
            <text x="315" y="82" textAnchor="middle" className="font-bold text-[13px]">2. Tatizo</text>
            <text x="315" y="130" textAnchor="middle" className="svg-muted text-[11px]">Nini kilibadilika?</text>
            <text x="570" y="24" textAnchor="middle" className="font-bold text-[13px]">3. Ugunduzi</text>
            <text x="570" y="70" textAnchor="middle" className="svg-muted text-[11px]">Data inasema nini?</text>
            <text x="795" y="64" textAnchor="end" className="font-bold text-[13px]">4. Pendekezo</text>
            <text x="795" y="112" textAnchor="end" className="svg-muted text-[11px]">Tufanye nini sasa?</text>
            <text x="430" y="206" textAnchor="middle" className="svg-hand text-[18px]" style={{ fill: 'var(--coral)' }}>Kumbuka: Bosi hana saa 2 — mpe jibu la Pendekezo ukurasa wa kwanza!</text>
          </svg>
        </Spot>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Spot id="domain-kpis" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--gold)] bg-[var(--gold-soft)]/35 space-y-2.5">
            <h4 className="font-bold text-sm">Nguzo 6 · Kujua Fani / Biashara (Sekta 6 &amp; KPIs)</h4>
            <ul className="text-xs space-y-1.5 text-[var(--fg)]">
              <li><b>Biashara &amp; Rejareja:</b> Gross Margin %, Repeat Customer Rate, Stock Turnover.</li>
              <li><b>Afya (Hospitali):</b> Patient Wait Time (dak), Bed Occupancy %, Readmission Rate.</li>
              <li><b>Kilimo, Fedha, Usafiri &amp; Utalii:</b> Mavuno/ekari, Default Rate (mikopo), On-time Delivery, Booking Occupancy.</li>
            </ul>
            <p className="text-[11px] font-semibold text-[var(--gold)]">Kanuni: Jifunze misamiati 20 ya sekta yako na uliza wataalamu mapema!</p>
          </Spot>

          <Spot id="ethics-folders" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--teal)] bg-[var(--teal-soft)]/35 space-y-2.5">
            <h4 className="font-bold text-sm">Nguzo 7 · Maadili &amp; Nidhamu (Mtiririko wa Folda 4)</h4>
            <svg viewBox="0 0 420 62" className="w-full h-16 bg-[var(--surface)] rounded-lg border border-[var(--line)]">
              <rect x="8" y="10" width="84" height="42" rx="6" className="wb-node-coral" />
              <text x="50" y="29" textAnchor="middle" className="font-mono-code font-bold text-[10px]">raw/ 🔒</text>
              <text x="50" y="43" textAnchor="middle" className="svg-muted text-[8.5px]">Usihariri!</text>
              <line x1="94" y1="31" x2="112" y2="31" stroke="var(--fg)" strokeWidth="2" />
              <rect x="114" y="10" width="84" height="42" rx="6" className="wb-node-blue" />
              <text x="156" y="29" textAnchor="middle" className="font-mono-code font-bold text-[10px]">code/</text>
              <text x="156" y="43" textAnchor="middle" className="svg-muted text-[8.5px]">SQL / Python</text>
              <line x1="200" y1="31" x2="218" y2="31" stroke="var(--fg)" strokeWidth="2" />
              <rect x="220" y="10" width="84" height="42" rx="6" className="wb-node-teal" />
              <text x="262" y="29" textAnchor="middle" className="font-mono-code font-bold text-[10px]">clean/</text>
              <text x="262" y="43" textAnchor="middle" className="svg-muted text-[8.5px]">+ Cleaning Log</text>
              <line x1="306" y1="31" x2="324" y2="31" stroke="var(--fg)" strokeWidth="2" />
              <rect x="326" y="10" width="86" height="42" rx="6" className="wb-node-gold" />
              <text x="369" y="29" textAnchor="middle" className="font-mono-code font-bold text-[10px]">outputs/</text>
              <text x="369" y="43" textAnchor="middle" className="svg-muted text-[8.5px]">Chati &amp; Ripoti</text>
            </svg>
            <p className="text-xs text-[var(--muted)]">Linda faragha (anonymization), andika Cleaning Log, na usifiche matokeo mabaya.</p>
          </Spot>
        </div>
      </div>
    );
  }

  if (slideId === 'mti-wa-test') {
    const getRecommendedTest = () => {
      if (testGoal === 'relate') {
        return isNormal
          ? { name: 'Pearson r Correlation', note: 'Kagua kwanza Scatter Plot kuona kama uhusiano ni mstari mnyoofu (linear).' }
          : { name: 'Spearman ρ (au Kendall τ)', note: 'Bora kama data ni ordinal au kuna outliers wengi.' };
      }
      if (testGoal === 'predict') {
        if (groups === '2-ind') return { name: 'Linear Regression', note: 'Outcome yako ni namba endelevu (mf. mauzo kwa TZS).' };
        if (groups === 'cat') return { name: 'Logistic Regression', note: 'Outcome yako ni Ndiyo / Hapana (mf. mteja ataondoka?).' };
        return { name: 'Poisson / Negative Binomial', note: 'Outcome yako ni idadi ya matukio (counts, mf. wateja kwa saa).' };
      }
      if (groups === '2-ind') {
        return isNormal
          ? { name: "Welch's t-test", note: 'Chaguo-msingi salama kwa vikundi 2 huru (haihitaji variances sawa).' }
          : { name: 'Mann-Whitney U Test', note: 'Bora kama data ina skewness kali au ni ordinal.' };
      }
      if (groups === '2-pair') {
        return isNormal
          ? { name: 'Paired t-test', note: 'Watu walewale waliopimwa kabla na baada (Before vs After).' }
          : { name: 'Wilcoxon Signed-Rank Test', note: 'Mbadala wa non-parametric kwa vipimo vya kabla na baada.' };
      }
      if (groups === '3+') {
        return isNormal
          ? { name: 'One-Way ANOVA (au Welch ANOVA) + Post-hoc', note: 'Vikundi 3 au zaidi; tumia Tukey/Games-Howell kuona vipi vinatofautiana.' }
          : { name: 'Kruskal-Wallis Test + Dunn Post-hoc', note: 'Vikundi 3+ visivyo normal.' };
      }
      return { name: 'Chi-Square (χ²) au Fisher Exact Test', note: 'Kulinganisha makundi ya categorical (counts / proportions).' };
    };
    const rec = getRecommendedTest();

    return (
      <div className="space-y-4">
        <div className="wb-card-sm p-3 md:p-4 overflow-x-auto bg-[var(--surface-alt)]">
          <svg viewBox="0 0 980 330" className="w-full min-w-[740px] h-auto" role="img" aria-label="Mti wa uamuzi wa kuchagua statistical test">
            <rect x="370" y="10" width="240" height="38" rx="9" className="wb-node-gold" />
            <text x="490" y="34" textAnchor="middle" className="svg-title text-[14px]">Unataka kufanya nini?</text>

            <g stroke="var(--fg)" strokeWidth="2" fill="none">
              <path d="M450 48 L275 88" />
              <path d="M530 48 L705 88" />
              <path d="M575 48 L895 88" />
            </g>

            <g opacity={!activeCueId || activeCueId === 'tree-compare' ? 1 : 0.38} onClick={() => onSelectCue?.('tree-compare')} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
              <rect x="175" y="88" width="200" height="36" rx="9" className="wb-node-teal" />
              <text x="275" y="111" textAnchor="middle" className="font-bold text-[13px]">Kulinganisha vikundi</text>
              <g stroke="var(--fg)" strokeWidth="1.8" fill="none">
                <path d="M235 124 L95 164" />
                <path d="M275 124 L275 164" />
                <path d="M320 124 L435 164" />
              </g>
              <rect x="15" y="164" width="160" height="84" rx="9" className="wb-node-teal" />
              <text x="95" y="186" textAnchor="middle" className="svg-muted text-[11px]">Vikundi 2 huru / paired</text>
              <text x="95" y="207" textAnchor="middle" className="font-bold text-[12px]">Welch t / Paired t</text>
              <text x="95" y="227" textAnchor="middle" className="svg-muted text-[10.5px]">au Mann-Whitney / Wilcoxon</text>

              <rect x="195" y="164" width="160" height="84" rx="9" className="wb-node-teal" />
              <text x="275" y="186" textAnchor="middle" className="svg-muted text-[11px]">Vikundi 3+ (Numeric)</text>
              <text x="275" y="207" textAnchor="middle" className="font-bold text-[12px]">ANOVA / Welch ANOVA</text>
              <text x="275" y="227" textAnchor="middle" className="svg-muted text-[10.5px]">au Kruskal-Wallis + Dunn</text>

              <rect x="370" y="164" width="145" height="84" rx="9" className="wb-node-teal" />
              <text x="442" y="186" textAnchor="middle" className="svg-muted text-[11px]">Counts / Makundi</text>
              <text x="442" y="207" textAnchor="middle" className="font-bold text-[12px]">Chi-square (χ²)</text>
              <text x="442" y="227" textAnchor="middle" className="svg-muted text-[10.5px]">au Fisher Exact Test</text>
            </g>

            <g opacity={!activeCueId || activeCueId === 'tree-relation' ? 1 : 0.38} onClick={() => onSelectCue?.('tree-relation')} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
              <rect x="605" y="88" width="200" height="36" rx="9" className="wb-node-blue" />
              <text x="705" y="111" textAnchor="middle" className="font-bold text-[13px]">Uhusiano wa variables 2</text>
              <g stroke="var(--fg)" strokeWidth="1.8" fill="none">
                <path d="M675 124 L625 164" />
                <path d="M735 124 L775 164" />
              </g>
              <rect x="550" y="164" width="140" height="84" rx="9" className="wb-node-blue" />
              <text x="620" y="186" textAnchor="middle" className="svg-muted text-[11px]">Linear, normal</text>
              <text x="620" y="207" textAnchor="middle" className="font-bold text-[12px]">Pearson r</text>
              <text x="620" y="227" textAnchor="middle" className="svg-muted text-[10.5px]">Scatter plot kwanza</text>

              <rect x="700" y="164" width="135" height="84" rx="9" className="wb-node-blue" />
              <text x="767" y="186" textAnchor="middle" className="svg-muted text-[11px]">Rank / outliers</text>
              <text x="767" y="207" textAnchor="middle" className="font-bold text-[12px]">Spearman ρ</text>
              <text x="767" y="227" textAnchor="middle" className="svg-muted text-[10.5px]">au Kendall τ</text>
            </g>

            <g opacity={!activeCueId || activeCueId === 'tree-predict' ? 1 : 0.38} onClick={() => onSelectCue?.('tree-predict')} style={{ cursor: onSelectCue ? 'pointer' : 'default' }}>
              <rect x="835" y="88" width="130" height="36" rx="9" className="wb-node-gold" />
              <text x="900" y="111" textAnchor="middle" className="font-bold text-[13px]">Kutabiri outcome</text>
              <line x1="900" y1="124" x2="900" y2="148" stroke="var(--fg)" strokeWidth="1.8" />
              <rect x="842" y="148" width="122" height="36" rx="7" className="wb-node-gold" />
              <text x="903" y="170" textAnchor="middle" className="font-bold text-[11px]">Linear (Namba)</text>
              <rect x="842" y="190" width="122" height="36" rx="7" className="wb-node-gold" />
              <text x="903" y="212" textAnchor="middle" className="font-bold text-[11px]">Logistic (Yes/No)</text>
              <rect x="842" y="232" width="122" height="36" rx="7" className="wb-node-gold" />
              <text x="903" y="254" textAnchor="middle" className="font-bold text-[11px]">Poisson (Counts)</text>
            </g>

            <text x="16" y="295" className="svg-hand text-[19px]" style={{ fill: 'var(--coral)' }}>
              Welch ni chaguo-msingi salama: haihitaji variances sawa! Kagua Shapiro-Wilk &amp; Levene&apos;s kabla ya kuhitimisha.
            </text>
          </svg>
        </div>

        <div className="p-4 wb-card-sm bg-[var(--surface-alt)]">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-[var(--teal)]" />
            <h4 className="font-bold text-sm">Mchaguaji wa Statistical Test (Jaribu Mwenyewe)</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3 text-xs">
            <div>
              <div className="font-bold mb-1.5">1. Unataka kufanya nini?</div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { k: 'compare', l: 'Linganisha vikundi' },
                  { k: 'relate', l: 'Uhusiano wa 2' },
                  { k: 'predict', l: 'Tabiri outcome' }
                ].map((o) => (
                  <button
                    key={o.k}
                    type="button"
                    onClick={() => setTestGoal(o.k as 'compare' | 'relate' | 'predict')}
                    className={`px-2.5 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                      testGoal === o.k ? 'bg-[var(--teal)] text-white border-[var(--fg)]' : 'bg-[var(--surface)] border-[var(--line)]'
                    }`}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            {testGoal !== 'relate' && (
              <div>
                <div className="font-bold mb-1.5">
                  {testGoal === 'compare' ? '2. Vikundi vingapi?' : '2. Aina ya outcome?'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(testGoal === 'compare'
                    ? [
                        { k: '2-ind', l: '2 Huru' },
                        { k: '2-pair', l: '2 Walewale' },
                        { k: '3+', l: '3+ Vikundi' },
                        { k: 'cat', l: 'Makundi/Counts' }
                      ]
                    : [
                        { k: '2-ind', l: 'Namba (Linear)' },
                        { k: 'cat', l: 'Yes/No (Logistic)' },
                        { k: '3+', l: 'Idadi (Poisson)' }
                      ]
                  ).map((o) => (
                    <button
                      key={o.k}
                      type="button"
                      onClick={() => setGroups(o.k as '2-ind' | '2-pair' | '3+' | 'cat')}
                      className={`px-2.5 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                        groups === o.k ? 'bg-[var(--blue)] text-white border-[var(--fg)]' : 'bg-[var(--surface)] border-[var(--line)]'
                      }`}
                    >
                      {o.l}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!(testGoal === 'compare' && groups === 'cat') && testGoal !== 'predict' && (
              <div>
                <div className="font-bold mb-1.5">3. Data ni Normal (Shapiro-Wilk)?</div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsNormal(true)}
                    className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                      isNormal ? 'bg-[var(--gold)] text-white border-[var(--fg)]' : 'bg-[var(--surface)] border-[var(--line)]'
                    }`}
                  >
                    Ndiyo (Parametric)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsNormal(false)}
                    className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                      !isNormal ? 'bg-[var(--coral)] text-white border-[var(--fg)]' : 'bg-[var(--surface)] border-[var(--line)]'
                    }`}
                  >
                    Hapana / Outliers
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="p-3 rounded-xl border-2 border-[var(--teal)] bg-[var(--teal-soft)]/50">
            <div className="text-xs font-bold text-[var(--teal)] uppercase">Test Inayopendekezwa</div>
            <div className="font-display font-bold text-lg">{rec.name}</div>
            <p className="text-xs text-[var(--muted)]">{rec.note}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <Spot id="tree-compare" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--teal)] bg-[var(--teal-soft)]/35">
            <h4 className="font-bold text-sm mb-1.5">Kulinganisha Vikundi</h4>
            <ul className="text-xs space-y-1 text-[var(--muted)]">
              <li>• Vikundi 2 huru: <b>Welch t-test</b> / Mann-Whitney U</li>
              <li>• Kabla &amp; Baada: <b>Paired t-test</b> / Wilcoxon</li>
              <li>• Vikundi 3+: <b>ANOVA</b> / Kruskal-Wallis</li>
              <li>• Categorical: <b>Chi-square</b> / Fisher</li>
            </ul>
          </Spot>
          <Spot id="tree-relation" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--blue)] bg-[var(--blue-soft)]/35">
            <h4 className="font-bold text-sm mb-1.5">Uhusiano wa Variables 2</h4>
            <ul className="text-xs space-y-1 text-[var(--muted)]">
              <li>• Mstari mnyoofu (linear): <b>Pearson r</b></li>
              <li>• Mpangilio / Outliers: <b>Spearman ρ</b> au Kendall τ</li>
              <li>• Daima chora Scatter Plot kabla ya kuamini r!</li>
            </ul>
          </Spot>
          <Spot id="tree-predict" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--gold)] bg-[var(--gold-soft)]/35">
            <h4 className="font-bold text-sm mb-1.5">Kutabiri Outcome</h4>
            <ul className="text-xs space-y-1 text-[var(--muted)]">
              <li>• Outcome namba: <b>Linear Regression</b></li>
              <li>• Yes / No: <b>Logistic Regression</b></li>
              <li>• Idadi (counts): <b>Poisson / NB Regression</b></li>
            </ul>
          </Spot>
        </div>

        <Spot id="tree-rules" activeId={activeCueId} onSelect={onSelectCue} className="p-3.5 rounded-xl border-2 border-dashed border-[var(--fg)] bg-[var(--surface)] grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div><b>1. Assumptions:</b> Shapiro-Wilk / Q-Q, Levene&apos;s, Independence.</div>
          <div><b>2. Ripoti Kamili:</b> Statistic, df, p-value, Effect size, 95% CI, n.</div>
          <div><b>3. Tests Nyingi:</b> Rekebisha na Holm / Bonferroni; Post-hoc baada ya ANOVA.</div>
        </Spot>
      </div>
    );
  }

  if (slideId === 'eda-ab-testing') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Spot id="eda-boxplot" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--teal)] bg-[var(--teal-soft)]/25">
            <h4 className="font-bold text-base mb-2">1. EDA: Anatomia ya Boxplot &amp; Skewness (IQR)</h4>
            <svg viewBox="0 0 420 175" className="w-full h-auto mb-2">
              <line x1="20" y1="135" x2="400" y2="135" stroke="var(--fg)" strokeWidth="2" />
              <line x1="65" y1="75" x2="125" y2="75" stroke="var(--fg)" strokeWidth="2.5" />
              <line x1="65" y1="60" x2="65" y2="90" stroke="var(--fg)" strokeWidth="2.5" />
              <rect x="125" y="45" width="120" height="60" rx="4" className="wb-node-teal" />
              <line x1="175" y1="45" x2="175" y2="105" stroke="var(--coral)" strokeWidth="3.5" />
              <line x1="245" y1="75" x2="315" y2="75" stroke="var(--fg)" strokeWidth="2.5" />
              <line x1="315" y1="60" x2="315" y2="90" stroke="var(--fg)" strokeWidth="2.5" />
              <circle cx="365" cy="75" r="6" fill="var(--coral)" stroke="var(--fg)" strokeWidth="1.5" />
              <circle cx="385" cy="75" r="6" fill="var(--coral)" stroke="var(--fg)" strokeWidth="1.5" />

              <text x="65" y="122" textAnchor="middle" className="svg-muted text-[11px]">Min</text>
              <text x="125" y="122" textAnchor="middle" className="font-bold text-[11px]">Q1 (25%)</text>
              <text x="175" y="34" textAnchor="middle" className="font-bold text-[12px]" style={{ fill: 'var(--coral)' }}>Median (50%)</text>
              <text x="245" y="122" textAnchor="middle" className="font-bold text-[11px]">Q3 (75%)</text>
              <text x="315" y="122" textAnchor="middle" className="svg-muted text-[11px]">Max</text>
              <text x="372" y="56" textAnchor="middle" className="font-bold text-[10.5px]" style={{ fill: 'var(--coral)' }}>Outliers (&gt; 1.5×IQR)</text>
              <text x="210" y="160" textAnchor="middle" className="svg-hand text-[17px]">Right-skewed: mkia upande wa kulia → Mean &gt; Median</text>
            </svg>
            <p className="text-xs text-[var(--muted)]">
              IQR = Q3 − Q1 (50% ya data iliyo katikati). Daima kagua Boxplot &amp; Histogram kabla ya kuchagua test!
            </p>
          </Spot>

          <Spot id="eda-confounder" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--coral)] bg-[var(--coral-soft)]/25">
            <h4 className="font-bold text-base mb-2">2. Mtego: Correlation ≠ Causation (Confounder)</h4>
            <svg viewBox="0 0 420 175" className="w-full h-auto mb-2">
              <rect x="135" y="12" width="150" height="44" rx="10" className="wb-node-gold" />
              <text x="210" y="32" textAnchor="middle" className="font-bold text-[12px]">Confounder (Siri)</text>
              <text x="210" y="48" textAnchor="middle" className="svg-muted text-[11px]">Joto / Msimu wa Mvua</text>

              <line x1="170" y1="56" x2="105" y2="100" stroke="var(--fg)" strokeWidth="2.5" />
              <line x1="250" y1="56" x2="315" y2="100" stroke="var(--fg)" strokeWidth="2.5" />

              <rect x="20" y="102" width="155" height="48" rx="10" className="wb-node-blue" />
              <text x="97" y="124" textAnchor="middle" className="font-bold text-[12px]">Mauzo ya Ice Cream</text>
              <text x="97" y="140" textAnchor="middle" className="svg-muted text-[10.5px]">(au Maembe sokoni)</text>

              <rect x="245" y="102" width="155" height="48" rx="10" className="wb-node-coral" />
              <text x="322" y="124" textAnchor="middle" className="font-bold text-[12px]">Kuzama / Malaria</text>
              <text x="322" y="140" textAnchor="middle" className="svg-muted text-[10.5px]">Vyote hupanda pamoja!</text>

              <line x1="178" y1="126" x2="242" y2="126" stroke="var(--coral)" strokeWidth="2" strokeDasharray="4 3" />
              <text x="210" y="121" textAnchor="middle" className="font-bold text-[12px]" style={{ fill: 'var(--coral)' }}>SIYO</text>
              <text x="210" y="166" textAnchor="middle" className="svg-hand text-[16px]">Kuambatana pamoja hakumaanishi kimoja kimesababisha kingine!</text>
            </svg>
            <p className="text-xs text-[var(--muted)]">
              Pia jihadhari na <b>Simpson&apos;s Paradox</b>: mwenendo wa jumla unaweza kugeuka ukitenganisha makundi madogo (mf. umri/mkoa).
            </p>
          </Spot>
        </div>

        <Spot id="eda-ab" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)] space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="font-bold text-sm">3. A/B Testing ya Kitaalamu (Njia Pekee ya Kuthibitisha Causation)</h4>
            <span className="font-hand text-lg text-[var(--teal)]">Randomization ndiyo siri ya haki!</span>
          </div>
          <svg viewBox="0 0 860 110" className="w-full min-w-[600px] h-auto bg-[var(--surface)] rounded-xl border border-[var(--line)]">
            <rect x="14" y="30" width="140" height="48" rx="8" className="wb-node-gold" />
            <text x="84" y="51" textAnchor="middle" className="font-bold text-[11.5px]">Watumiaji (100%)</text>
            <text x="84" y="67" textAnchor="middle" className="svg-muted text-[10px]">Sample size (80% Power)</text>

            <path d="M156 54 L220 54 L265 26" fill="none" stroke="var(--fg)" strokeWidth="2" />
            <path d="M220 54 L265 82" fill="none" stroke="var(--fg)" strokeWidth="2" />
            <text x="190" y="45" textAnchor="middle" className="font-bold text-[10px]" style={{ fill: 'var(--teal)' }}>50/50 Split</text>

            <rect x="268" y="8" width="185" height="40" rx="8" className="wb-node-blue" />
            <text x="360" y="26" textAnchor="middle" className="font-bold text-[11px]">Kundi A (Control)</text>
            <text x="360" y="40" textAnchor="middle" className="svg-muted text-[10px]">Bei / Mpangilio wa Zamani</text>

            <rect x="268" y="62" width="185" height="40" rx="8" className="wb-node-teal" />
            <text x="360" y="80" textAnchor="middle" className="font-bold text-[11px]">Kundi B (Treatment)</text>
            <text x="360" y="94" textAnchor="middle" className="svg-muted text-[10px]">Mabadiliko Mapya</text>

            <path d="M456 28 L515 54 M456 82 L515 54 L548 54" fill="none" stroke="var(--fg)" strokeWidth="2" />
            <rect x="550" y="20" width="294" height="68" rx="9" className="wb-node-coral" />
            <text x="697" y="42" textAnchor="middle" className="font-bold text-[11.5px]">Linganisha (Usikatize Mapema!)</text>
            <text x="697" y="60" textAnchor="middle" className="svg-muted text-[10px]">Primary Metric (mf. Mauzo) + p-value &amp; CI</text>
            <text x="697" y="76" textAnchor="middle" className="font-bold text-[10px]" style={{ fill: 'var(--coral)' }}>Guardrails: Faida, Kasi, &amp; Malalamiko</text>
          </svg>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-lg border border-[var(--line)] bg-[var(--surface)]">
              <div className="font-bold text-[var(--teal)] mb-1">1. Randomization</div>
              <p className="text-[var(--muted)]">Gawa watumiaji 50/50 kwa bahati nasibu ili vikundi viwili vilingane.</p>
            </div>
            <div className="p-3 rounded-lg border border-[var(--line)] bg-[var(--surface)]">
              <div className="font-bold text-[var(--blue)] mb-1">2. Control (A) vs B</div>
              <p className="text-[var(--muted)]">Kundi A linaona hali ya kawaida; Kundi B linaona mabadiliko mapya.</p>
            </div>
            <div className="p-3 rounded-lg border border-[var(--line)] bg-[var(--surface)]">
              <div className="font-bold text-[var(--gold)] mb-1">3. Sample Size &amp; Muda</div>
              <p className="text-[var(--muted)]">Kokotoa sample size mapema (Power 80%) — usichungulie na kukatisha mapema!</p>
            </div>
            <div className="p-3 rounded-lg border border-[var(--coral)] bg-[var(--coral-soft)]/25">
              <div className="font-bold text-[var(--coral)] mb-1">4. Guardrail Metrics</div>
              <p className="text-[var(--muted)]">Kama kubofya kumeongezeka lakini faida au kasi imeshuka, kataa B!</p>
            </div>
          </div>
        </Spot>
      </div>
    );
  }

  if (slideId === 'zana-excel-sql') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Spot id="tool-excel" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--teal)] bg-[var(--teal-soft)]/30 space-y-2.5">
            <h4 className="font-bold text-base">Excel · Fomula 4 za Dhahabu &amp; Pivot Flow</h4>
            <div className="space-y-2 text-xs font-mono-code">
              <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                <b>=TRIM(CLEAN(PROPER(A2)))</b>
                <div className="font-sans text-[var(--muted)] mt-0.5">Huondoa nafasi za ziada na kurekebisha herufi kubwa/ndogo.</div>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                <b>=XLOOKUP(ID, Meza_ID, Meza_Bei, &quot;Haipo&quot;)</b>
                <div className="font-sans text-[var(--muted)] mt-0.5">Huunganisha majedwali mawili kwa usalama zaidi kuliko VLOOKUP.</div>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                <b>=SUMIFS(Mauzo, Mkoa, &quot;Dodoma&quot;, Mwezi, &quot;Mei&quot;)</b>
                <div className="font-sans text-[var(--muted)] mt-0.5">Hujumlisha mauzo kwa vigezo vingi kwa wakati mmoja.</div>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                <b>Rows 10,000 → Pivot Table + Slicers → Muhtasari (Mkoa × Bidhaa)</b>
                <div className="font-sans text-[var(--muted)] mt-0.5">Muhtasari wa maelfu ya mistari kwa kubofya tu bila fomula ngumu.</div>
              </div>
            </div>
          </Spot>

          <Spot id="tool-sql-order" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--blue)] bg-[var(--blue-soft)]/30">
            <h4 className="font-bold text-base mb-2">SQL · Mpangilio wa Kompyuta (1 → 6) vs Kuandika</h4>
            <div className="p-3 rounded-lg bg-[var(--surface)] border border-[var(--line)] font-mono-code text-xs space-y-1 mb-3">
              <div><span className="text-[var(--blue)] font-bold">SELECT</span> mkoa, <span className="text-[var(--teal)]">SUM</span>(mauzo) AS jumla <span className="text-[var(--muted)]">// 5 (Chagua)</span></div>
              <div><span className="text-[var(--blue)] font-bold">FROM</span> mauzo_2026 m <span className="text-[var(--muted)]">// 1 (Inaanzia hapa!)</span></div>
              <div><span className="text-[var(--blue)] font-bold">LEFT JOIN</span> wateja w ON m.wateja_id = w.id <span className="text-[var(--muted)]">// 1b</span></div>
              <div><span className="text-[var(--blue)] font-bold">WHERE</span> tarehe &gt;= &apos;2026-01-01&apos; <span className="text-[var(--muted)]">// 2 (Chuja mistari)</span></div>
              <div><span className="text-[var(--blue)] font-bold">GROUP BY</span> mkoa <span className="text-[var(--muted)]">// 3 (Kusanya makundi)</span></div>
              <div><span className="text-[var(--blue)] font-bold">HAVING</span> SUM(mauzo) &gt; 1000000 <span className="text-[var(--muted)]">// 4 (Chuja makundi)</span></div>
              <div><span className="text-[var(--blue)] font-bold">ORDER BY</span> jumla DESC; <span className="text-[var(--muted)]">// 6 (Panga)</span></div>
            </div>
            <p className="text-xs text-[var(--muted)]">Kanuni ya Baraa: WHERE huchuja mistari KABLA ya GROUP BY; HAVING huchuja makundi BAADA ya GROUP BY!</p>
          </Spot>
        </div>

        <Spot id="tool-sql-joins" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-bold text-sm">Michoro ya Venn ya SQL JOINs (Wateja = A, Malipo = B)</h4>
            <span className="text-xs font-semibold text-[var(--coral)]">Tahadhari: Kagua COUNT(*) kabla &amp; baada ya JOIN kuzuia Join Explosion!</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-xs">
            {[
              { name: 'INNER JOIN', desc: 'Waliopo A na B pekee', left: 'none', mid: 'var(--teal)', right: 'none' },
              { name: 'LEFT JOIN', desc: 'Wote wa A + mechi za B', left: 'var(--blue)', mid: 'var(--blue)', right: 'none' },
              { name: 'RIGHT JOIN', desc: 'Wote wa B + mechi za A', left: 'none', mid: 'var(--gold)', right: 'var(--gold)' },
              { name: 'FULL JOIN', desc: 'Kila kitu cha A na B', left: 'var(--coral)', mid: 'var(--coral)', right: 'var(--coral)' }
            ].map((j) => (
              <div key={j.name} className="p-3 rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                <svg viewBox="0 0 120 72" className="w-28 h-16 mx-auto mb-1">
                  <defs>
                    <clipPath id={`clip-${j.name}-l`}><circle cx="44" cy="36" r="24" /></clipPath>
                  </defs>
                  <circle cx="44" cy="36" r="24" fill={j.left} fillOpacity="0.45" stroke="var(--fg)" strokeWidth="2" />
                  <circle cx="76" cy="36" r="24" fill={j.right} fillOpacity="0.45" stroke="var(--fg)" strokeWidth="2" />
                  <circle cx="76" cy="36" r="24" fill={j.mid} fillOpacity="0.7" clipPath={`url(#clip-${j.name}-l)`} />
                  <text x="32" y="40" textAnchor="middle" className="font-bold text-[11px]">A</text>
                  <text x="88" y="40" textAnchor="middle" className="font-bold text-[11px]">B</text>
                </svg>
                <div className="font-mono-code font-bold">{j.name}</div>
                <div className="text-[var(--muted)]">{j.desc}</div>
              </div>
            ))}
          </div>
          <div className="p-2.5 rounded-lg border border-[var(--coral)] bg-[var(--coral-soft)]/30 text-xs font-mono-code text-center">
            Join Explosion: Meza A (rows 2 zenye ID=5) × Meza B (rows 3 zenye ID=5) = <b className="text-[var(--coral)]">6 rows (Mauzo yanazidishwa mara 3 ❌!)</b>
          </div>
        </Spot>

        <Spot id="tool-sql-pro" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--gold)] bg-[var(--gold-soft)]/25 space-y-2.5">
          <h4 className="font-bold text-sm">SQL ya Kiwango cha Juu (CTEs &amp; Window Functions — Baraa Favorite)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono-code text-xs">
            <div className="p-3 rounded-lg bg-[var(--surface)] border border-[var(--line)] space-y-0.5">
              <div className="font-sans font-bold text-[var(--gold)] mb-1">CTE (WITH) — Gawanya tatizo kubwa hatua kwa hatua</div>
              <div><b>WITH</b> mauzo_mkoa <b>AS</b> (</div>
              <div className="pl-3">SELECT mkoa, wateja_id, SUM(kiasi) AS jumla</div>
              <div className="pl-3">FROM mauzo GROUP BY mkoa, wateja_id</div>
              <div>) SELECT * FROM mauzo_mkoa WHERE jumla &gt; 500000;</div>
            </div>
            <div className="p-3 rounded-lg bg-[var(--surface)] border border-[var(--line)] space-y-0.5">
              <div className="font-sans font-bold text-[var(--teal)] mb-1">Window Functions — Nafasi bila kupoteza rows</div>
              <div>SELECT mkoa, wateja_id, jumla,</div>
              <div className="pl-3"><b>ROW_NUMBER() OVER</b> (<b>PARTITION BY</b> mkoa</div>
              <div className="pl-6"><b>ORDER BY</b> jumla DESC) AS nafasi</div>
              <div>FROM mauzo_mkoa;</div>
            </div>
          </div>
          <div className="text-xs text-[var(--muted)]">
            <b>Tofauti Kuu:</b> <code>GROUP BY</code> hukusanya rows 10 zikawa row 1; <code>OVER (PARTITION BY ...)</code> huhifadhi rows zote 10 na kuongeza nafasi au jumla ya mkoa pembeni!
          </div>
        </Spot>
      </div>
    );
  }

  if (slideId === 'zana-bi-python') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Spot id="bi-star-schema" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--gold)] bg-[var(--gold-soft)]/25 space-y-2.5">
            <h4 className="font-bold text-base">Power Query (ETL) &amp; Star Schema (Mchoro wa Nyota)</h4>
            <div className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--line)] font-mono-code text-[11px] text-center">
              <b>ETL:</b> Extract (CSV/SQL) → Transform (Power Query Safisha) → Load (Star Schema)
            </div>
            <svg viewBox="0 0 420 215" className="w-full h-auto">
              <line x1="210" y1="108" x2="75" y2="48" stroke="var(--fg)" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="210" y1="108" x2="345" y2="48" stroke="var(--fg)" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="210" y1="108" x2="75" y2="170" stroke="var(--fg)" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="210" y1="108" x2="345" y2="170" stroke="var(--fg)" strokeWidth="2" strokeDasharray="4 3" />

              <rect x="145" y="73" width="130" height="70" rx="10" className="wb-node-gold" />
              <text x="210" y="100" textAnchor="middle" className="font-bold text-[13px]">FACT: Mauzo</text>
              <text x="210" y="120" textAnchor="middle" className="svg-muted text-[11px]">IDs, Kiasi, TZS</text>

              <rect x="15" y="20" width="115" height="48" rx="8" className="wb-node-teal" />
              <text x="72" y="48" textAnchor="middle" className="font-bold text-[12px]">Dim: Wateja</text>

              <rect x="290" y="20" width="115" height="48" rx="8" className="wb-node-teal" />
              <text x="347" y="48" textAnchor="middle" className="font-bold text-[12px]">Dim: Bidhaa</text>

              <rect x="15" y="146" width="115" height="48" rx="8" className="wb-node-blue" />
              <text x="72" y="174" textAnchor="middle" className="font-bold text-[12px]">Dim: Kalenda</text>

              <rect x="290" y="146" width="115" height="48" rx="8" className="wb-node-blue" />
              <text x="347" y="174" textAnchor="middle" className="font-bold text-[12px]">Dim: Matawi</text>
            </svg>
            <p className="text-xs text-[var(--muted)]">Safisha kwanza kwenye <b>Power Query (ETL)</b>, kisha tenganisha Fact Table (matukio) na Dimension Tables (maelezo).</p>
          </Spot>

          <div className="space-y-4">
            <Spot id="bi-dax" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--blue)] bg-[var(--blue-soft)]/30 space-y-2.5">
              <h4 className="font-bold text-sm">DAX Filter Context &amp; Z-Pattern Dashboard Wireframe</h4>
              <div className="font-mono-code text-xs space-y-1 bg-[var(--surface)] p-3 rounded-lg border border-[var(--line)]">
                <div><b>Jumla Mauzo =</b> SUM(FactMauzo[Kiasi_TZS])</div>
                <div><b>Wastani =</b> DIVIDE([Jumla Mauzo], COUNTROWS(FactMauzo), 0)</div>
                <div><b>Mauzo Dodoma =</b> CALCULATE([Jumla Mauzo], DimMatawi[Mkoa] = &quot;Dodoma&quot;)</div>
              </div>
              <svg viewBox="0 0 380 128" className="w-full h-auto bg-[var(--surface)] rounded-lg border border-[var(--line)]">
                <rect x="10" y="10" width="112" height="28" rx="5" className="wb-node-teal" />
                <text x="66" y="28" textAnchor="middle" className="font-bold text-[9.5px]">KPI 1: Mauzo</text>
                <rect x="134" y="10" width="112" height="28" rx="5" className="wb-node-gold" />
                <text x="190" y="28" textAnchor="middle" className="font-bold text-[9.5px]">KPI 2: Faida %</text>
                <rect x="258" y="10" width="112" height="28" rx="5" className="wb-node-blue" />
                <text x="314" y="28" textAnchor="middle" className="font-bold text-[9.5px]">KPI 3: Wateja</text>

                <rect x="10" y="46" width="210" height="42" rx="5" className="wb-node-paper" />
                <text x="115" y="70" textAnchor="middle" className="font-bold text-[10px]">Mwenendo kwa Miezi (Line)</text>
                <rect x="228" y="46" width="142" height="42" rx="5" className="wb-node-paper" />
                <text x="299" y="70" textAnchor="middle" className="font-bold text-[10px]">Mikoa Bora (Bar)</text>

                <rect x="10" y="95" width="360" height="24" rx="5" className="wb-node-paper" />
                <text x="190" y="111" textAnchor="middle" className="svg-muted text-[9.5px]">Jedwali la Maelezo ya Chini (Drill-through Details)</text>
                <path d="M24 24 L350 24 L30 68 L350 106" fill="none" stroke="var(--coral)" strokeWidth="1.8" strokeDasharray="4 3" />
              </svg>
            </Spot>

            <Spot id="py-pandas" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--teal)] bg-[var(--teal-soft)]/30 space-y-2">
              <h4 className="font-bold text-sm">Python &amp; Pandas (Mtiririko wa Kazi Kubwa)</h4>
              <div className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--line)] font-mono-code text-[10.5px] text-center">
                read_csv() → info() &amp; isna() → merge() → groupby() → .to_csv()
              </div>
              <div className="font-mono-code text-xs space-y-1 bg-[var(--surface)] p-3 rounded-lg border border-[var(--line)]">
                <div>import pandas as pd</div>
                <div>df = pd.read_csv(&quot;raw/mauzo.csv&quot;)</div>
                <div>df.isna().sum() <span className="text-[var(--muted)]"># kagua mapengo</span></div>
                <div>df.merge(wateja, on=&quot;id&quot;, how=&quot;left&quot;)</div>
                <div>df.groupby(&quot;mkoa&quot;)[&quot;tzs&quot;].mean()</div>
              </div>
            </Spot>
          </div>
        </div>
      </div>
    );
  }

  if (slideId === 'career-git-interview') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Spot id="career-git" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--teal)] bg-[var(--teal-soft)]/30 space-y-3">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[var(--teal)]" />
              <h4 className="font-bold text-base">1. Git &amp; GitHub Portfolio README</h4>
            </div>
            <svg viewBox="0 0 420 74" className="w-full h-auto bg-[var(--surface)] rounded-lg border border-[var(--line)]">
              <rect x="8" y="14" width="84" height="46" rx="7" className="wb-node-gold" />
              <text x="50" y="34" textAnchor="middle" className="font-bold text-[10px]">Kompyuta</text>
              <text x="50" y="48" textAnchor="middle" className="svg-muted text-[9px]">Code &amp; Charts</text>
              <line x1="94" y1="37" x2="112" y2="37" stroke="var(--fg)" strokeWidth="2" />
              <rect x="114" y="14" width="86" height="46" rx="7" className="wb-node-blue" />
              <text x="157" y="34" textAnchor="middle" className="font-mono-code font-bold text-[10px]">git add .</text>
              <text x="157" y="48" textAnchor="middle" className="svg-muted text-[9px]">Andaa faili</text>
              <line x1="202" y1="37" x2="220" y2="37" stroke="var(--fg)" strokeWidth="2" />
              <rect x="222" y="14" width="86" height="46" rx="7" className="wb-node-teal" />
              <text x="265" y="34" textAnchor="middle" className="font-mono-code font-bold text-[9.5px]">git commit</text>
              <text x="265" y="48" textAnchor="middle" className="svg-muted text-[9px]">Hifadhi toleo</text>
              <line x1="310" y1="37" x2="328" y2="37" stroke="var(--fg)" strokeWidth="2" />
              <rect x="330" y="14" width="82" height="46" rx="7" className="wb-node-coral" />
              <text x="371" y="34" textAnchor="middle" className="font-mono-code font-bold text-[9.5px]">git push</text>
              <text x="371" y="48" textAnchor="middle" className="svg-muted text-[9px]">GitHub Live!</text>
            </svg>
            <ul className="text-xs space-y-1.5 list-disc pl-4 text-[var(--fg)]">
              <li><b>Swali la Biashara:</b> Mradi ulikuwa unatatua tatizo gani hasa?</li>
              <li><b>Zana &amp; Folda:</b> <code>raw/</code>, <code>clean/</code>, <code>code/</code>, <code>outputs/</code>.</li>
              <li><b>Matokeo (Picha 2):</b> Weka picha za chati/dashboard juu kabisa ya README!</li>
              <li><b>Mapendekezo:</b> Hatua 3 za kuchukua kesho asubuhi.</li>
            </ul>
          </Spot>

          <Spot id="career-ai" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--coral)] bg-[var(--coral-soft)]/25 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[var(--coral)]" />
              <h4 className="font-bold text-base">2. Sheria za Kutumia AI Kwa Busara</h4>
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg border-2 border-[var(--teal)] bg-[var(--teal-soft)]/40">
                <b className="text-[var(--teal)]">✓ RUHUSA (Taa ya Kijani):</b>
                <p className="mt-1 text-[var(--fg)]">Kuandika rasimu ya SQL/Pandas, kutafsiri error messages, au kupanga muundo wa README.</p>
              </div>
              <div className="p-3 rounded-lg border-2 border-[var(--coral)] bg-[var(--coral-soft)]/45">
                <b className="text-[var(--coral)]">✕ MARUFUKU (Taa Nyekundu):</b>
                <p className="mt-1 text-[var(--fg)]">Kuweka majina/namba za simu/siri za wateja kwenye AI ya bure, au kukopi matokeo bila kuhakiki kwenye data halisi!</p>
              </div>
            </div>
          </Spot>
        </div>

        <Spot id="career-interview" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)] space-y-3">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[var(--gold)]" />
            <h4 className="font-bold text-sm">3. Formula ya Kufaulu Interview &amp; Take-Home Case (STAR + SAFARI)</h4>
          </div>
          <svg viewBox="0 0 860 72" className="w-full min-w-[580px] h-auto bg-[var(--surface)] rounded-lg border border-[var(--line)]">
            <rect x="12" y="12" width="190" height="48" rx="8" className="wb-node-teal" />
            <text x="107" y="32" textAnchor="middle" className="font-bold text-[11px]">1. Fafanua Kwanza</text>
            <text x="107" y="48" textAnchor="middle" className="svg-muted text-[9.5px]">Uliza scope, kodi &amp; KPIs</text>
            <line x1="204" y1="36" x2="226" y2="36" stroke="var(--fg)" strokeWidth="2" />
            <rect x="228" y="12" width="190" height="48" rx="8" className="wb-node-blue" />
            <text x="323" y="32" textAnchor="middle" className="font-bold text-[11px]">2. Kagua Ubora</text>
            <text x="323" y="48" textAnchor="middle" className="svg-muted text-[9.5px]">Missing, duplicates, outliers</text>
            <line x1="420" y1="36" x2="442" y2="36" stroke="var(--fg)" strokeWidth="2" />
            <rect x="444" y="12" width="190" height="48" rx="8" className="wb-node-gold" />
            <text x="539" y="32" textAnchor="middle" className="font-bold text-[11px]">3. Eleza Sababu</text>
            <text x="539" y="48" textAnchor="middle" className="svg-muted text-[9.5px]">Segmentation ya makundi</text>
            <line x1="636" y1="36" x2="658" y2="36" stroke="var(--fg)" strokeWidth="2" />
            <rect x="660" y="12" width="188" height="48" rx="8" className="wb-node-coral" />
            <text x="754" y="32" textAnchor="middle" className="font-bold text-[11px]">4. Pendekezo la Pesa</text>
            <text x="754" y="48" textAnchor="middle" className="svg-muted text-[9.5px]">Okoa gharama / ongeza faida</text>
          </svg>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-lg border border-[var(--line)] bg-[var(--surface)]">
              <div className="font-bold text-[var(--teal)] mb-1">1. Fafanua Kwanza</div>
              <p className="text-[var(--muted)]">Usikimbilie kujibu. Uliza: &quot;Je, mauzo haya yanajumuisha kodi au marejesho?&quot;</p>
            </div>
            <div className="p-3 rounded-lg border border-[var(--line)] bg-[var(--surface)]">
              <div className="font-bold text-[var(--blue)] mb-1">2. Taja Metrics &amp; Ubora</div>
              <p className="text-[var(--muted)]">Eleza utakagua missing values, duplicates, na outliers kabla ya kuhitimisha.</p>
            </div>
            <div className="p-3 rounded-lg border border-[var(--line)] bg-[var(--surface)]">
              <div className="font-bold text-[var(--gold)] mb-1">3. Eleza Sababu (Sio Tu &apos;Nini&apos;)</div>
              <p className="text-[var(--muted)]">Linganisha makundi na ueleze ni wapi mabadiliko yalitokea (Segmentation).</p>
            </div>
            <div className="p-3 rounded-lg border border-[var(--coral)] bg-[var(--coral-soft)]/25">
              <div className="font-bold text-[var(--coral)] mb-1">4. Pendekezo la Pesa</div>
              <p className="text-[var(--muted)]">Malizia kwa hatua inayoweza kuokoa gharama au kuongeza mapato.</p>
            </div>
          </div>
        </Spot>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Spot id="proj-4" activeId={activeCueId} onSelect={onSelectCue} className="p-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { tag: 'Mradi 1 · Excel', title: 'Mauzo ya Duka Dogo', q: 'Bidhaa ipi huleta faida kubwa?', out: 'Data safi, Pivot Table, chati 3, sentensi 5.' },
            { tag: 'Mradi 2 · SQL', title: 'Afya / Elimu (Umma)', q: 'Mkoa upi una changamoto zaidi?', out: 'Query 10 zenye maelezo, jedwali, chati 2.' },
            { tag: 'Mradi 3 · Takwimu', title: 'Linganisha Vikundi A vs B', q: 'Tofauti ni ya kweli kitakwimu?', out: 'Assumptions, Test sahihi, Effect size, 95% CI.' },
            { tag: 'Mradi 4 · Mwisho', title: 'SAFARI Kwenye Dashboard', q: 'Fani unayoipenda (Power BI)', out: 'Cleaning log, Dashboard, Executive Summary.' }
          ].map((p) => (
            <div key={p.tag} className="p-4 wb-card-sm bg-[var(--surface-alt)]">
              <div className="text-xs font-bold text-[var(--teal)] mb-1">{p.tag}</div>
              <h4 className="font-bold text-sm mb-1.5">{p.title}</h4>
              <p className="text-xs text-[var(--muted)] mb-1"><b>Swali:</b> {p.q}</p>
              <p className="text-xs text-[var(--fg)]"><b>Toa:</b> {p.out}</p>
            </div>
          ))}
        </div>
      </Spot>

      <Spot id="proj-sources" activeId={activeCueId} onSelect={onSelectCue} className="p-4 border-2 border-[var(--gold)] bg-[var(--gold-soft)]/35">
        <div className="font-bold text-sm mb-1">Vyanzo Bora vya Data za Umma za Kuanzia Leo</div>
        <p className="text-xs text-[var(--fg)]">
          Ofisi ya Taifa ya Takwimu Tanzania (NBS) · Benki ya Dunia (World Bank Open Data) · Our World in Data · Kaggle Datasets (hakikisha leseni inaruhusu).
        </p>
      </Spot>

      <Spot id="proj-session" activeId={activeCueId} onSelect={onSelectCue} className="p-4 wb-card-sm bg-[var(--surface-alt)] space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h4 className="font-bold text-sm">Kikao cha Mwalimu: Jinsi ya Kumfundisha Mwingine Leo (Dakika 120)</h4>
          <span className="font-hand text-lg text-[var(--coral)]">Nusu ya muda ni mazoezi ya mwanafunzi!</span>
        </div>

        <div className="overflow-x-auto">
          <svg viewBox="0 0 920 130" className="w-full min-w-[700px] h-auto" role="img" aria-label="Ratiba ya kikao cha dakika 120">
            <rect x="20" y="20" width="73" height="68" className="wb-node-teal" />
            <text x="56" y="48" textAnchor="middle" className="font-bold text-[11px]">Picha</text>
            <text x="56" y="64" textAnchor="middle" className="font-bold text-[11px]">kubwa</text>
            <text x="56" y="106" textAnchor="middle" className="svg-muted text-[11px]">dak 0–10</text>

            <rect x="93" y="20" width="147" height="68" className="wb-node-blue" />
            <text x="166" y="48" textAnchor="middle" className="font-bold text-[12px]">SAFARI &amp; Mfano</text>
            <text x="166" y="66" textAnchor="middle" className="svg-muted text-[10.5px]">+ mitego 6</text>
            <text x="166" y="106" textAnchor="middle" className="svg-muted text-[11px]">dak 10–30</text>

            <rect x="240" y="20" width="220" height="68" className="wb-node-gold" />
            <text x="350" y="50" textAnchor="middle" className="font-bold text-[12px]">Fanya Pamoja</text>
            <text x="350" y="68" textAnchor="middle" className="svg-muted text-[11px]">wewe unaonyesha</text>
            <text x="350" y="106" textAnchor="middle" className="svg-muted text-[11px]">dak 30–60</text>

            <rect x="460" y="20" width="220" height="68" className="wb-node-teal" />
            <text x="570" y="50" textAnchor="middle" className="font-bold text-[12px]">Anafanya Mwenyewe</text>
            <text x="570" y="68" textAnchor="middle" className="svg-muted text-[11px]">wewe unaangalia tu</text>
            <text x="570" y="106" textAnchor="middle" className="svg-muted text-[11px]">dak 60–90</text>

            <rect x="680" y="20" width="147" height="68" className="wb-node-blue" />
            <text x="753" y="48" textAnchor="middle" className="font-bold text-[12px]">Anafundisha</text>
            <text x="753" y="65" textAnchor="middle" className="font-bold text-[12px]">tena</text>
            <text x="753" y="106" textAnchor="middle" className="svg-muted text-[11px]">dak 90–110</text>

            <rect x="827" y="20" width="73" height="68" className="wb-node-gold" />
            <text x="863" y="48" textAnchor="middle" className="font-bold text-[11px]">Kazi ya</text>
            <text x="863" y="64" textAnchor="middle" className="font-bold text-[11px]">nyumbani</text>
            <text x="863" y="106" textAnchor="middle" className="svg-muted text-[11px]">dak 110–120</text>
          </svg>
        </div>
      </Spot>
    </div>
  );
};
