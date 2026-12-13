import React, { useState, useRef } from 'react';
import {
  Gift,
  Upload,
  Download,
  Palette,
  Sparkles,
  Camera,
  Heart,
  Award,
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { SystemConfig } from '../types';
import { DEFAULT_LOGOS } from '../constants';

interface PosterDesignerProps {
  config: SystemConfig;
}

export const PosterDesigner: React.FC<PosterDesignerProps> = ({ config }) => {
  const posterRef = useRef<HTMLDivElement>(null);

  const [category, setCategory] = useState<'birthday' | 'congrats' | 'custom'>(
    'birthday'
  );
  const [headline, setHeadline] = useState('HERI YA SIKU YA KUZALIWA!');
  const [personName, setPersonName] = useState('Mhe. Sabato S. Magendo');
  const [personTitle, setPersonTitle] = useState('Katibu - Elimu na Uvumbuzi (CNMS)');
  const [message, setMessage] = useState(
    'Tunakutakia heri, baraka, afya njema na maisha marefu yenye mafanikio tele katika uongozi na masomo yako.'
  );
  const [fromText, setFromText] = useState(
    'Kutoka: Ofisi ya Gavana na Sekretarieti Zote, UDOSO-CNMS 2026/2027'
  );
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [themeIndex, setThemeIndex] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const themes = [
    {
      name: 'Dhahabu & Kifalme (Gold & Luxury)',
      bg: 'bg-gradient-to-br from-amber-950 via-slate-900 to-amber-900',
      accent: 'text-amber-300',
      border: 'border-amber-400/40',
      glow: 'shadow-amber-500/20',
      pill: 'bg-amber-400/20 text-amber-300 border-amber-400/30',
    },
    {
      name: 'Bluu ya Kifalme (Royal Blue)',
      bg: 'bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950',
      accent: 'text-blue-300',
      border: 'border-blue-400/40',
      glow: 'shadow-blue-500/20',
      pill: 'bg-blue-400/20 text-blue-300 border-blue-400/30',
    },
    {
      name: 'Zambarau & Lulu (Royal Purple)',
      bg: 'bg-gradient-to-br from-purple-950 via-slate-900 to-fuchsia-950',
      accent: 'text-fuchsia-300',
      border: 'border-fuchsia-400/40',
      glow: 'shadow-fuchsia-500/20',
      pill: 'bg-fuchsia-400/20 text-fuchsia-300 border-fuchsia-400/30',
    },
    {
      name: 'Kijani cha Ushindi (Emerald Victory)',
      bg: 'bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950',
      accent: 'text-emerald-300',
      border: 'border-emerald-400/40',
      glow: 'shadow-emerald-500/20',
      pill: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/30',
    },
  ];

  const currentTheme = themes[themeIndex];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExportPoster = async () => {
    if (!posterRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(posterRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#0f172a',
      });
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `Poster_${personName.replace(/\s+/g, '_')}.png`;
      a.click();
    } catch (e) {
      console.error(e);
      alert('Imeshindikana kupakua bango.');
    } finally {
      setIsExporting(false);
    }
  };

  const setCategoryTemplate = (cat: 'birthday' | 'congrats' | 'custom') => {
    setCategory(cat);
    if (cat === 'birthday') {
      setHeadline('HERI YA SIKU YA KUZALIWA!');
      setMessage(
        'Tunakutakia heri, baraka, afya njema na maisha marefu yenye mafanikio tele katika uongozi na masomo yako.'
      );
    } else if (cat === 'congrats') {
      setHeadline('PONGEZI ZA DHATI KWA MAFANIKIO!');
      setMessage(
        'Uongozi wa UDOSO CNMS unakupongeza kwa dhati kwa hatua hii kubwa. Kazi yako njema na kujituma vinaendelea kuleta fahari katika ndaki yetu.'
      );
    } else {
      setHeadline('UJUMBE WA HERI NA PONGEZI');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-pink-50 text-pink-700">
              <Gift size={22} />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Mbuni wa Mabango (Pongezi na Heri ya Kuzaliwa)
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Tengeneza mabango ya kisasa ya kuwapongeza viongozi na wanafunzi kwa
            siku ya kuzaliwa au mafanikio na upakue picha yenye ubora wa juu (HD)!
          </p>
        </div>

        <button
          onClick={handleExportPoster}
          disabled={isExporting}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs shadow-md transition-all shrink-0"
        >
          <Download size={16} /> Pakua Bango (HD PNG)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-800 text-sm border-b pb-2">
            Taarifa za Bango
          </h3>

          {/* Category selection */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setCategoryTemplate('birthday')}
              className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                category === 'birthday'
                  ? 'border-pink-600 bg-pink-50 text-pink-700'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              Heri ya Kuzaliwa
            </button>
            <button
              type="button"
              onClick={() => setCategoryTemplate('congrats')}
              className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                category === 'congrats'
                  ? 'border-pink-600 bg-pink-50 text-pink-700'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              Pongezi / Ushindi
            </button>
            <button
              type="button"
              onClick={() => setCategoryTemplate('custom')}
              className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                category === 'custom'
                  ? 'border-pink-600 bg-pink-50 text-pink-700'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              Ujumbe Maalumu
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Kichwa Kikuu (Headline)
            </label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Jina la Mhusika
            </label>
            <input
              type="text"
              value={personName}
              onChange={(e) => setPersonName(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Cheo / Nafasi
            </label>
            <input
              type="text"
              value={personTitle}
              onChange={(e) => setPersonTitle(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Picha ya Mhusika (Upload Photo)
            </label>
            <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-300 rounded-xl hover:border-pink-500 cursor-pointer bg-slate-50">
              <Camera size={24} className="text-slate-400 mb-1" />
              <span className="text-xs font-bold text-slate-600">
                {imagePreview ? 'Badilisha Picha' : 'Chagua Picha kutoka kifaa chako'}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Ujumbe wa Heri
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Kutoka Kwa (Signoff)
            </label>
            <input
              type="text"
              value={fromText}
              onChange={(e) => setFromText(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Mandhari ya Rangi (Theme)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {themes.map((th, idx) => (
                <button
                  key={th.name}
                  type="button"
                  onClick={() => setThemeIndex(idx)}
                  className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                    themeIndex === idx
                      ? 'border-pink-600 bg-pink-50 text-pink-900 font-bold'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  {th.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Poster Canvas */}
        <div className="lg:col-span-7 flex justify-center">
          <div
            ref={posterRef}
            className={`w-full max-w-[480px] aspect-[4/5] rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between text-white border ${currentTheme.bg} ${currentTheme.border} ${currentTheme.glow}`}
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Top Brand */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 relative z-10">
              <img
                src={config.logo_udom || DEFAULT_LOGOS.udom}
                alt="UDOM"
                className="w-12 h-12 object-contain"
              />
              <div className="text-center px-2">
                <span className="text-[10px] tracking-widest font-black uppercase text-white/80 block">
                  CHUO KIKUU CHA DODOMA
                </span>
                <span className="text-[9px] tracking-wider uppercase text-white/60 font-semibold block">
                  UDOSO • CNMS 2026/2027
                </span>
              </div>
              <img
                src={config.logo_udoso || DEFAULT_LOGOS.udoso}
                alt="UDOSO"
                className="w-12 h-12 object-contain"
              />
            </div>

            {/* Main Content Area */}
            <div className="my-auto py-6 flex flex-col items-center text-center relative z-10 space-y-4">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest border ${currentTheme.pill}`}
              >
                <Sparkles size={12} /> {headline}
              </span>

              {/* Photo Frame */}
              <div className="relative">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1.5 border-2 border-white/30 shadow-2xl relative mx-auto bg-slate-800 overflow-hidden flex items-center justify-center">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt={personName}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-slate-800 flex flex-col items-center justify-center text-white/40">
                      <Camera size={32} />
                      <span className="text-[10px] mt-1">Picha Hapa</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Name & Title */}
              <div className="space-y-1">
                <h3
                  className={`text-xl sm:text-2xl font-black tracking-tight ${currentTheme.accent}`}
                >
                  {personName}
                </h3>
                <p className="text-xs uppercase tracking-wider text-white/80 font-semibold">
                  {personTitle}
                </p>
              </div>

              {/* Message */}
              <p className="text-xs text-white/90 max-w-sm italic leading-relaxed px-2 font-serif">
                "{message}"
              </p>
            </div>

            {/* Bottom Signoff */}
            <div className="pt-4 border-t border-white/10 text-center relative z-10">
              <p className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">
                {fromText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
