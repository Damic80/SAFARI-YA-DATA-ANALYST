import React, { useState, useRef, useEffect } from 'react';
import {
  FileText,
  Download,
  Palette,
  Check,
  Shield,
  QrCode,
  Sparkles,
  Phone,
  Users,
} from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import { LeaderUser, SecretariatId, SystemConfig } from '../types';
import { SECRETARIAT_MAP, DEFAULT_LOGOS } from '../constants';
import { fmtD } from '../utils';

interface OfficialFlyerGeneratorProps {
  currentUser: LeaderUser;
  config: SystemConfig;
  allLeaders: LeaderUser[];
}

export const OfficialFlyerGenerator: React.FC<OfficialFlyerGeneratorProps> = ({
  currentUser,
  config,
  allLeaders,
}) => {
  const flyerRef = useRef<HTMLDivElement>(null);

  const isAdmin = currentUser.role === 'admin' || currentUser.id === 'og3';

  // Customization states
  const [refNumber, setRefNumber] = useState(
    'UDOM/CNMS/UDOSO/2026/VOL.1/04'
  );
  const [flyerDate, setFlyerDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [selectedOffice, setSelectedOffice] = useState<SecretariatId>(
    currentUser.office
  );
  const [flyerTitle, setFlyerTitle] = useState(
    'TANGAZO RASMI: USAJILI WA WANAFUNZI NA MAELEKEZO YA SEMESTA YA KWANZA 2026/2027'
  );
  const [flyerBody, setFlyerBody] = useState(
    `Uongozi wa Serikali ya Wanafunzi (UDOSO) Ndaki ya Sayansi Asilia na Hisabati (CNMS) unapenda kuwataarifu wanafunzi wote kuhusu taratibu za kuanza kwa muhula mpya wa masomo.

1. Wanafunzi wote wanatakiwa kukamilisha usajili wa masomo kupitia mfumo wa SR2 kabla ya tarehe ya mwisho.
2. Malipo yote ya ada na malazi yanapaswa kufanyika kwa kutumia namba sahihi za malipo (Control Numbers) zilizotolewa rasmi.
3. Wanafunzi wenye changamoto zozote za kitaaluma au malazi wanashauriwa kufika katika Ofisi za Sekretarieti husika kwa ajili ya usaidizi.

Tunaendelea kuwatakia masomo mema na yenye mafanikio.`
  );

  const [themeColor, setThemeColor] = useState<'navy' | 'emerald' | 'gold' | 'maroon' | 'black'>('navy');
  const [includeSignatures, setIncludeSignatures] = useState(true);
  const [includeStamp, setIncludeStamp] = useState(true);
  const [includeQr, setIncludeQr] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [contactQrDataUrl, setContactQrDataUrl] = useState<string | null>(null);

  // Multi-leader signatory selection state: allows picking 1, 2, or more leaders who issued the letter
  const defaultSignatoryIds = [
    allLeaders.find((l) => l.rank === 1)?.id || allLeaders[0]?.id,
    allLeaders.find((l) => l.rank === 3)?.id || allLeaders[2]?.id,
  ].filter(Boolean) as string[];

  const [selectedSignatoryIds, setSelectedSignatoryIds] = useState<string[]>(
    defaultSignatoryIds.length > 0 ? defaultSignatoryIds : [currentUser.id]
  );

  const toggleSignatory = (id: string) => {
    if (selectedSignatoryIds.includes(id)) {
      if (selectedSignatoryIds.length === 1) {
        alert('Barua au tangazo lazima liwe na angalau kiongozi mmoja anayetia saini.');
        return;
      }
      setSelectedSignatoryIds(selectedSignatoryIds.filter((x) => x !== id));
    } else {
      setSelectedSignatoryIds([...selectedSignatoryIds, id]);
    }
  };

  const colorThemes = {
    navy: {
      name: 'Bluu ya Kijeshi (Navy)',
      primary: '#1e3a8a',
      border: 'border-blue-900',
      text: 'text-blue-900',
    },
    emerald: {
      name: 'Kijani Kibichi (Emerald)',
      primary: '#065f46',
      border: 'border-emerald-800',
      text: 'text-emerald-900',
    },
    gold: {
      name: 'Dhahabu Rasmi (Amber)',
      primary: '#b45309',
      border: 'border-amber-700',
      text: 'text-amber-900',
    },
    maroon: {
      name: 'Maroon ya Kifalme',
      primary: '#881337',
      border: 'border-rose-900',
      text: 'text-rose-950',
    },
    black: {
      name: 'Nyeusi Rasmi (Classic)',
      primary: '#0f172a',
      border: 'border-slate-900',
      text: 'text-slate-900',
    },
  };

  const currentTheme = colorThemes[themeColor];
  const officeMeta = SECRETARIAT_MAP[selectedOffice];

  // Specific leaders of this secretariat only!
  const officeLeaders = allLeaders.filter((l) => l.office === selectedOffice);

  // Resolved list of signatories chosen by the user
  const activeSignatories = allLeaders
    .filter((l) => selectedSignatoryIds.includes(l.id))
    .sort((a, b) => a.rank - b.rank);

  // Generate Secretariat Contact QR Code whenever selectedOffice changes
  useEffect(() => {
    const contactText =
      `UDOSO-CNMS MAWASILIANO:\n${officeMeta?.name.toUpperCase()}\n` +
      officeLeaders
        .map((l) => `${l.name} (${l.title}): ${l.phones.join(', ')}`)
        .join('\n') +
      `\nBarua Pepe: udoso@udom.ac.tz`;

    QRCode.toDataURL(
      contactText,
      {
        width: 180,
        margin: 1,
        color: { dark: '#0f172a', light: '#ffffff' },
      },
      (err, url) => {
        if (!err && url) {
          setContactQrDataUrl(url);
        }
      }
    );
  }, [selectedOffice, officeLeaders, officeMeta]);

  const handleExportPNG = async () => {
    if (!flyerRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(flyerRef.current, {
        scale: 2.5,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `Tangazo_Rasmi_CNMS_${selectedOffice}.png`;
      a.click();
    } catch (e) {
      console.error(e);
      alert('Imeshindikana kupakua picha.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    if (!flyerRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(flyerRef.current, {
        scale: 2.2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Tangazo_Rasmi_CNMS_${selectedOffice}.pdf`);
    } catch (e) {
      console.error(e);
      alert('Imeshindikana kupakua PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-50 text-purple-700">
              <FileText size={22} />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Muunda Tangazo Rasmi (Official Letterhead Generator)
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Tengeneza matangazo rasmi yenye nembo, namba ya kumbukumbu, ruhusa ya
            kuchagua kuweka mhuri na sahihi, na QR Code yenye namba za simu za
            ofisi husika!
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleExportPNG}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md"
          >
            <Download size={15} /> Pakua Picha (HD PNG)
          </button>
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-bold text-xs shadow-sm"
          >
            <Download size={15} /> Pakua PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editor Controls */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-800 text-sm border-b pb-2">
            Mipangilio ya Tangazo
          </h3>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Rangi ya Mandhari (Theme Color)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(colorThemes) as (keyof typeof colorThemes)[]).map(
                (key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setThemeColor(key)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                      themeColor === key
                        ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{colorThemes[key].name.split(' ')[0]}</span>
                    {themeColor === key && <Check size={14} className="text-blue-600" />}
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Ofisi Inayotoa Tangazo (QR Code Itabeba Namba Zao)
            </label>
            <select
              value={selectedOffice}
              disabled={!isAdmin}
              onChange={(e) =>
                setSelectedOffice(e.target.value as SecretariatId)
              }
              className={`w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 outline-none ${
                !isAdmin ? 'bg-slate-100 cursor-not-allowed text-slate-500' : 'bg-white'
              }`}
            >
              {Object.values(SECRETARIAT_MAP).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.short})
                </option>
              ))}
            </select>
            {!isAdmin && (
              <p className="text-[10px] text-slate-400 mt-1">
                Kama kiongozi, unatoa tangazo kwa niaba ya {officeMeta?.name}. Admin anaweza kubadili ofisi.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Kumbukumbu Na.
              </label>
              <input
                type="text"
                value={refNumber}
                onChange={(e) => setRefNumber(e.target.value)}
                className="w-full p-2 rounded-xl border border-slate-300 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Tarehe ya Tangazo
              </label>
              <input
                type="date"
                value={flyerDate}
                onChange={(e) => setFlyerDate(e.target.value)}
                className="w-full p-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Kichwa cha Tangazo
            </label>
            <textarea
              rows={2}
              value={flyerTitle}
              onChange={(e) => setFlyerTitle(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Maudhui ya Tangazo
            </label>
            <textarea
              rows={7}
              value={flyerBody}
              onChange={(e) => setFlyerBody(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs leading-relaxed"
            />
          </div>

          {/* Multi-Leader Signatories Selection (Kiongozi Mmoja au Zaidi wa Ofisi Husika) */}
          <div className="space-y-2 pt-2 border-t">
            <div className="flex items-center justify-between">
              <span className="block text-[11px] font-extrabold uppercase text-slate-700">
                Viongozi Wanaotoa / Kusaini Tangazo ({activeSignatories.length}):
              </span>
              <span className="text-[10px] text-blue-600 font-semibold">
                Chagua 1 au zaidi
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              {isAdmin
                ? 'Kama Admin Mkuu, unaweza kuteua viongozi kutoka ofisi yoyote:'
                : `Viongozi walioidhinishwa kutoka ${officeMeta?.name || 'Ofisi Yako'}:`}
            </p>

            <div className="max-h-48 overflow-y-auto space-y-1.5 p-2 bg-slate-50 rounded-xl border border-slate-200">
              {allLeaders
                .filter((l) => {
                  if (isAdmin) return true;
                  // Leaders can only pick signatories from their own office or Ofisi ya Gavana (Gavana & Katibu Mkuu)
                  return l.office === selectedOffice || l.office === 'og';
                })
                .sort((a, b) => a.rank - b.rank)
                .map((lead) => {
                  const isChecked = selectedSignatoryIds.includes(lead.id);
                  const isLeaderOffice = lead.office === selectedOffice;
                  return (
                    <label
                      key={lead.id}
                      className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors text-xs ${
                        isChecked
                          ? 'bg-blue-100/70 border border-blue-300'
                          : 'bg-white border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSignatory(lead.id)}
                          className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <span className="font-bold text-slate-900 block leading-tight">
                            {lead.name}
                          </span>
                          <span className="text-[10px] text-slate-500 block">
                            {lead.title}
                          </span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 uppercase shrink-0">
                        {SECRETARIAT_MAP[lead.office]?.short || 'CNMS'}
                      </span>
                    </label>
                  );
                })}
            </div>
          </div>

          {/* Permissive Toggles for Signature & Stamp */}
          <div className="space-y-2 pt-2 border-t">
            <span className="block text-[11px] font-extrabold uppercase text-slate-700">
              Ruhusa za Mihuri na Sahihi Kwenye Nyaraka:
            </span>

            <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSignatures}
                onChange={(e) => setIncludeSignatures(e.target.checked)}
                className="rounded text-blue-600 w-4 h-4"
              />
              Weka Sahihi Rasmi za Viongozi
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={includeStamp}
                onChange={(e) => setIncludeStamp(e.target.checked)}
                className="rounded text-blue-600 w-4 h-4"
              />
              Weka Mhuri Rasmi wa Ofisi Husika
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={includeQr}
                onChange={(e) => setIncludeQr(e.target.checked)}
                className="rounded text-blue-600 w-4 h-4"
              />
              Weka QR Code ya Mawasiliano ya Ofisi Hii
            </label>
          </div>
        </div>

        {/* Live Document Canvas */}
        <div className="lg:col-span-8 flex justify-center">
          <div
            ref={flyerRef}
            className="w-full max-w-[680px] bg-white p-8 sm:p-12 shadow-2xl rounded-sm border border-slate-300 relative text-slate-900"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-800">
              <img
                src={config.logo_udom || DEFAULT_LOGOS.udom}
                alt="UDOM Logo"
                className="w-16 h-16 object-contain"
              />
              <div className="text-center px-2">
                <h1 className="text-base sm:text-lg font-bold tracking-wide uppercase leading-tight">
                  CHUO KIKUU CHA DODOMA
                </h1>
                <h2 className="text-xs sm:text-sm font-bold uppercase leading-tight text-slate-700">
                  NDAKI YA SAYANSI ASILIA NA HISABATI (CNMS)
                </h2>
                <h3 className="text-xs sm:text-sm font-bold uppercase leading-tight text-blue-900">
                  SERIKALI YA WANAFUNZI (UDOSO)
                </h3>
                <h4
                  className="text-xs font-bold uppercase mt-1 tracking-wider"
                  style={{ color: currentTheme.primary }}
                >
                  {officeMeta?.name || 'OFISI YA GAVANA'}
                </h4>
              </div>
              <img
                src={config.logo_udoso || DEFAULT_LOGOS.udoso}
                alt="UDOSO Logo"
                className="w-16 h-16 object-contain"
              />
            </div>

            {/* Sub-header meta */}
            <div className="flex items-center justify-between text-[11px] pt-3 pb-2 text-slate-700 font-semibold border-b border-slate-200">
              <span>Kumb. Na: {refNumber}</span>
              <span>Tarehe: {fmtD(flyerDate)}</span>
            </div>

            {/* Title */}
            <div className="my-6 text-center">
              <span
                className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest text-white rounded mb-2"
                style={{ backgroundColor: currentTheme.primary }}
              >
                TANGAZO RASMI
              </span>
              <h2 className="text-base sm:text-lg font-bold uppercase underline underline-offset-4 decoration-2 leading-snug">
                {flyerTitle}
              </h2>
            </div>

            {/* Body */}
            <div className="text-sm leading-relaxed text-slate-800 whitespace-pre-wrap space-y-4 my-6 text-justify">
              {flyerBody}
            </div>

            {/* Signoff Header */}
            <div className="mt-8 text-xs font-bold uppercase tracking-wider text-slate-700">
              {activeSignatories.length > 1
                ? 'LIMETOLEWA NA KUSAINIWA KWA PAMOJA NA:'
                : 'LIMETOLEWA NA KUSAINIWA NA:'}
            </div>

            {/* Stamp & Signatures Block */}
            {includeSignatures && (
              <div className="mt-4 pt-4 border-t border-slate-200 relative">
                {/* Dynamically render all selected signatories */}
                <div
                  className={`grid gap-6 items-end relative ${
                    activeSignatories.length === 1
                      ? 'grid-cols-1 max-w-xs mx-auto text-center'
                      : activeSignatories.length === 2
                      ? 'grid-cols-2 text-center'
                      : 'grid-cols-2 sm:grid-cols-3 text-center'
                  }`}
                >
                  {activeSignatories.map((sigLead, sIdx) => (
                    <div key={sigLead.id} className="text-center relative">
                      <div className="h-12 flex items-center justify-center">
                        {sigLead.sig ? (
                          <img
                            src={sigLead.sig}
                            alt={`Sahihi ya ${sigLead.name}`}
                            className="max-h-12 object-contain"
                          />
                        ) : (
                          <span className="italic text-blue-900 font-serif text-lg">
                            {sigLead.name.split(' ').map((n, i) => (i === 0 ? n[0] + '.' : n)).join(' ')}
                          </span>
                        )}
                      </div>
                      <div className="w-36 border-t border-slate-800 mx-auto mt-1"></div>
                      <p className="font-bold text-xs uppercase mt-1">
                        {sigLead.name.toUpperCase()}
                      </p>
                      <p className="text-[10px] text-slate-600 font-semibold leading-tight">
                        {sigLead.title.toUpperCase()}
                      </p>
                      <p className="text-[9px] text-slate-400 font-medium">
                        {SECRETARIAT_MAP[sigLead.office]?.short || 'UDOSO CNMS'}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Stamp placed realistically adjacent/overlapping signatories */}
                {includeStamp && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-4 border-dashed border-red-700/80 p-1 flex flex-col items-center justify-center text-center transform -rotate-12 select-none pointer-events-none shadow-xs shrink-0 bg-red-50/15 z-10">
                    {officeMeta?.stamp ? (
                      <img
                        src={officeMeta.stamp}
                        alt="Mhuri Rasmi"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full border border-red-700 flex flex-col items-center justify-center p-1">
                        <span className="text-[7px] font-extrabold uppercase text-red-800">
                          UDOSO - CNMS
                        </span>
                        <span className="text-[6px] font-bold text-red-700">
                          ★ LAKIRI RASMI ★
                        </span>
                        <span className="text-[7px] font-black text-red-900">
                          {officeMeta?.short}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Bottom Secretariat-Specific Contact QR Code & Details */}
            {includeQr && (
              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between gap-4 text-slate-700 font-sans">
                <div className="space-y-1 text-xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-800 block">
                    Mawasiliano Rasmi ya {officeMeta?.name}:
                  </span>
                  <div className="space-y-0.5 text-[11px]">
                    {officeLeaders.map((lead) => (
                      <p key={lead.id} className="text-slate-600">
                        <strong className="text-slate-800">{lead.title}:</strong>{' '}
                        {lead.name} • Simu:{' '}
                        <span className="font-mono font-bold text-blue-800">
                          {lead.phones[0]}
                        </span>
                      </p>
                    ))}
                  </div>
                  <span className="text-[9px] text-slate-400 block pt-0.5">
                    Skani QR Code kupata namba zote za ofisi hii moja kwa moja
                  </span>
                </div>

                {contactQrDataUrl && (
                  <div className="p-1.5 bg-white border border-slate-300 rounded-xl shadow-xs shrink-0 flex flex-col items-center">
                    <img
                      src={contactQrDataUrl}
                      alt="Secretariat Contacts QR"
                      className="w-16 h-16 object-contain"
                    />
                    <span className="text-[8px] font-bold text-slate-500 uppercase mt-0.5">
                      Piga / Skani
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
