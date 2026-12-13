import React, { useState } from 'react';
import {
  Settings,
  Download,
  Upload,
  RefreshCw,
  ShieldCheck,
  Building,
  Image,
  Share2,
  CheckCircle2,
  AlertTriangle,
  FileJson,
} from 'lucide-react';
import { SystemConfig } from '../types';
import { syncService } from '../syncService';
import { downloadBlob } from '../utils';

interface SettingsAndBackupProps {
  config: SystemConfig;
  onUpdateConfig: (config: SystemConfig) => void;
  onStateReload: () => void;
}

export const SettingsAndBackup: React.FC<SettingsAndBackupProps> = ({
  config,
  onUpdateConfig,
  onStateReload,
}) => {
  const [contact, setContact] = useState(config.contact);
  const [year, setYear] = useState(config.year);
  const [groupY1, setGroupY1] = useState(
    config.groups.find((g) => g.id === 'y1')?.link || ''
  );
  const [groupY2, setGroupY2] = useState(
    config.groups.find((g) => g.id === 'y2')?.link || ''
  );
  const [groupY3, setGroupY3] = useState(
    config.groups.find((g) => g.id === 'y3')?.link || ''
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedGroups = config.groups.map((g) => {
      if (g.id === 'y1') return { ...g, link: groupY1 };
      if (g.id === 'y2') return { ...g, link: groupY2 };
      if (g.id === 'y3') return { ...g, link: groupY3 };
      return g;
    });

    const newConfig: SystemConfig = {
      ...config,
      contact: contact.trim(),
      year: year.trim(),
      groups: updatedGroups,
    };

    onUpdateConfig(newConfig);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportBackup = () => {
    const jsonStr = syncService.exportBackupJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const dateStr = new Date().toISOString().slice(0, 10);
    downloadBlob(`UDOSO_CNMS_Kumbukumbu_Kamili_${dateStr}.json`, blob);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const content = reader.result as string;
      const ok = syncService.importBackupJson(content);
      if (ok) {
        alert(
          'Takwimu zote zimerejeshwa kikamilifu bila kupoteza kumbukumbu yoyote!'
        );
        onStateReload();
      } else {
        alert('Faili halina muundo sahihi wa UDOSO-CNMS.');
      }
    };
    reader.readAsText(file);
  };

  const handleLogoUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'udom' | 'udoso'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (type === 'udom') {
        onUpdateConfig({ ...config, logo_udom: dataUrl });
      } else {
        onUpdateConfig({ ...config, logo_udoso: dataUrl });
      }
      alert(`Nembo ya ${type.toUpperCase()} imeboreshwa!`);
    };
    reader.readAsDataURL(file);
  };

  const handleResetFactory = () => {
    if (
      confirm(
        'ONYO: Je, una uhakika unataka kurejesha mfumo kwenye hali ya kwanza kabisa (Factory Reset)? Takwimu zote zisizohifadhiwa kwenye faili zitarejeshwa.'
      )
    ) {
      syncService.resetToFactory();
      onStateReload();
      alert('Mfumo umerejeshwa kwenye hali ya kwanza.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-slate-100 text-slate-800">
              <Settings size={22} />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Mipangilio ya Mfumo na Hifadhi Salama (100% Zero Data Loss)
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Dhibiti nakala za kumbukumbu (Backup & Restore), viungo vya makundi
            ya WhatsApp, mawasiliano ya ofisi, na nembo rasmi.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200">
          <ShieldCheck size={18} className="text-emerald-600" />
          Hifadhi ya Kwenye Kifaa Imewashwa (Offline-Ready)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: General Config & WhatsApp Links */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 text-sm border-b pb-3 flex items-center gap-2">
            <Building size={16} className="text-blue-600" />
            Taarifa za Barua na Mawasiliano Rasmi
          </h3>

          <form onSubmit={handleSaveConfig} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Mstari wa Mawasiliano (Simu & Barua Pepe)
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Mwaka wa Masomo / Serikali
              </label>
              <input
                type="text"
                required
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
              />
            </div>

            <div className="pt-2 border-t">
              <h4 className="font-bold text-slate-800 text-xs uppercase mb-3 flex items-center gap-1.5">
                <Share2 size={14} className="text-emerald-600" />
                Viungo vya Makundi Rasmi ya WhatsApp ya Wanafunzi (Links)
              </h4>

              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Kundi la Mwaka wa 1 (Year 1 CNMS)
                  </label>
                  <input
                    type="url"
                    placeholder="https://chat.whatsapp.com/..."
                    value={groupY1}
                    onChange={(e) => setGroupY1(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Kundi la Mwaka wa 2 (Year 2 CNMS)
                  </label>
                  <input
                    type="url"
                    placeholder="https://chat.whatsapp.com/..."
                    value={groupY2}
                    onChange={(e) => setGroupY2(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Kundi la Mwaka wa 3 (Year 3 CNMS)
                  </label>
                  <input
                    type="url"
                    placeholder="https://chat.whatsapp.com/..."
                    value={groupY3}
                    onChange={(e) => setGroupY3(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              {savedSuccess ? (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 size={14} /> Mipangilio imehifadhiwa salama!
                </span>
              ) : (
                <span></span>
              )}

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all"
              >
                Hifadhi Mabadiliko
              </button>
            </div>
          </form>

          {/* Logo uploads */}
          <div className="pt-4 border-t space-y-3">
            <h4 className="font-bold text-slate-800 text-xs uppercase flex items-center gap-1.5">
              <Image size={14} className="text-purple-600" />
              Nembo Rasmi (Logos)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-slate-200 rounded-2xl space-y-3 bg-slate-50/50">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    Nembo ya Chuo (UDOM)
                  </span>
                  <div className="w-10 h-10 p-1 bg-white rounded-xl shadow-xs border border-slate-200 flex items-center justify-center">
                    <img
                      src={config.logo_udom || undefined}
                      alt="UDOM"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-300 hover:border-blue-500 text-xs font-bold text-slate-700 cursor-pointer shadow-xs transition-all">
                  <Upload size={14} className="text-blue-600" /> Weka / Badilisha Nembo ya UDOM
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleLogoUpload(e, 'udom')}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="p-4 border border-slate-200 rounded-2xl space-y-3 bg-slate-50/50">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    Nembo ya Serikali (UDOSO)
                  </span>
                  <div className="w-10 h-10 p-1 bg-white rounded-xl shadow-xs border border-slate-200 flex items-center justify-center">
                    <img
                      src={config.logo_udoso || undefined}
                      alt="UDOSO"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-300 hover:border-blue-500 text-xs font-bold text-slate-700 cursor-pointer shadow-xs transition-all">
                  <Upload size={14} className="text-blue-600" /> Weka / Badilisha Nembo ya UDOSO
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleLogoUpload(e, 'udoso')}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Zero Data Loss, Backup & Restore Engine */}
        <div className="lg:col-span-5 space-y-6">
          {/* Zero Data Loss Card */}
          <div className="bg-gradient-to-br from-emerald-900 to-teal-950 text-white p-6 rounded-3xl shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300">
                <ShieldCheck size={22} />
              </span>
              <h3 className="font-bold text-lg">Ulinzi wa Kumbukumbu (Zero Data Loss)</h3>
            </div>
            <p className="text-xs text-emerald-100/90 leading-relaxed">
              Mfumo huu umeundwa kufanya kazi 100% hata bila mtandao wa intaneti
              (Offline-First). Taarifa zote zikiwemo ripoti, fomu za mahudhurio,
              matangazo na saini zinahifadhiwa mara moja kwenye hifadhi ya ndani ya
              kifaa chako (Storage Engine) na zinasawazishwa pindi mtandao
              unapopatikana!
            </p>
          </div>

          {/* Backup & Restore controls */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b pb-3 flex items-center gap-2">
              <FileJson size={16} className="text-amber-600" />
              Pakua au Rejesha Nakala ya Takwimu (JSON Backup)
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Unaweza kupakua nakala kamili ya mfumo wako mzima kama faili la
              JSON na kuihifadhi kwenye kompyuta au simu yako au kuituma kwa kifaa
              kingine ili kuendelea bila kupoteza kumbukumbu hata kidogo.
            </p>

            <div className="space-y-3 pt-2">
              <button
                onClick={handleExportBackup}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-xs shadow-md transition-all"
              >
                <Download size={15} />
                Pakua Nakala Kamili ya Takwimu (JSON Backup)
              </button>

              <label className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer transition-all">
                <Upload size={15} />
                Rejesha Takwimu Kutoka Faili la Backup
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportBackup}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Danger zone / Factory Reset */}
          <div className="bg-rose-50/60 p-6 rounded-2xl border border-rose-200 space-y-3">
            <h4 className="font-bold text-rose-900 text-xs uppercase flex items-center gap-1.5">
              <AlertTriangle size={14} className="text-rose-600" />
              Eneo la Hatari (Factory Reset)
            </h4>
            <p className="text-xs text-rose-700 leading-relaxed">
              Ukirejesha kwenye viwango vya kiwanda, mfumo utaanza upya na
              kurejesha orodha ya viongozi 13 wa msingi.
            </p>
            <button
              onClick={handleResetFactory}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              Rejesha Kwenye Viwango vya Kiwanda
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
