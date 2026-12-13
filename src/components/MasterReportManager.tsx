import React, { useState } from 'react';
import {
  Layers,
  Download,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  FileCheck,
  Building2,
} from 'lucide-react';
import {
  LeaderUser,
  ReportEntry,
  SecretariatId,
  ReportSubmission,
  SystemConfig,
} from '../types';
import { fmtD, monthLabelUp, downloadBlob } from '../utils';
import { generateReportPDF, generateReportDOCX } from '../documentGenerator';
import { SECRETARIAT_MAP, SW_MONTHS } from '../constants';

interface MasterReportManagerProps {
  currentUser: LeaderUser;
  reports: ReportEntry[];
  submissions: ReportSubmission[];
  config: SystemConfig;
  allLeaders: LeaderUser[];
}

export const MasterReportManager: React.FC<MasterReportManagerProps> = ({
  currentUser,
  reports,
  submissions,
  config,
  allLeaders,
}) => {
  const currentYear = new Date().getFullYear();
  const currentMonthNum = String(new Date().getMonth() + 1).padStart(2, '0');
  const [selectedMonth, setSelectedMonth] = useState(
    `${currentYear}-${currentMonthNum}`
  );

  // All 8 secretariats in official protocol order
  const officeOrder: SecretariatId[] = [
    'og',
    'elimu',
    'fedha',
    'afya',
    'ulinzi',
    'makazi',
    'michezo',
    'katiba',
  ];

  // Group reports by office
  const sectionsData = officeOrder.map((secId) => {
    const meta = SECRETARIAT_MAP[secId];
    const officeRows = reports
      .filter((r) => r.office === secId && r.date.startsWith(selectedMonth))
      .sort((a, b) => a.date.localeCompare(b.date));

    const subKey = `${selectedMonth}_${secId}`;
    const sub = submissions.find((s) => s.id === subKey);

    return {
      secId,
      name: meta?.name || secId,
      short: meta?.short || secId,
      rows: officeRows,
      isSubmitted: !!sub,
    };
  });

  const totalActivities = sectionsData.reduce(
    (acc, s) => acc + s.rows.length,
    0
  );
  const submittedCount = sectionsData.filter((s) => s.isSubmitted).length;

  const handleDownloadMasterPDF = async () => {
    const sections = sectionsData.map((s) => ({
      heading: `${s.name.toUpperCase()} (${s.short})`,
      rows: s.rows.map((r) => ({
        date: fmtD(r.date),
        tukio: r.tukio,
        utekelezaji: r.utekelezaji,
        hatua: r.hatua,
      })),
    }));

    const model = {
      orgLines: [
        'CHUO KIKUU CHA DODOMA',
        'NDAKI YA SAYANSI ASILIA NA HISABATI (CNMS)',
        'SERIKALI YA WANAFUNZI (UDOSO)',
        'OFISI YA GAVANA',
      ],
      contact: config.contact,
      title: `RIPOTI KUU YA PAMOJA YA SHUGHULI ZA SEKRETARIETI ZOTE ZA CNMS KWA MWEZI WA ${monthLabelUp(
        selectedMonth
      )}`,
      sections,
      prepared: [
        {
          name: 'MICHAEL FABIAN JIBULIKA',
          lines: ['KATIBU MKUU MTENDAJI', 'UDOSO CNMS 2026/2027'],
        },
      ],
      filename: `Ripoti_Kuu_Pamoja_CNMS_${selectedMonth}.pdf`,
    };

    const blob = await generateReportPDF(
      model,
      config.logo_udom || undefined,
      config.logo_udoso || undefined
    );
    downloadBlob(model.filename, blob);
  };

  const handleDownloadMasterDOCX = async () => {
    const sections = sectionsData.map((s) => ({
      heading: `${s.name.toUpperCase()} (${s.short})`,
      rows: s.rows.map((r) => ({
        date: fmtD(r.date),
        tukio: r.tukio,
        utekelezaji: r.utekelezaji,
        hatua: r.hatua,
      })),
    }));

    const model = {
      orgLines: [
        'CHUO KIKUU CHA DODOMA',
        'NDAKI YA SAYANSI ASILIA NA HISABATI (CNMS)',
        'SERIKALI YA WANAFUNZI (UDOSO)',
        'OFISI YA GAVANA',
      ],
      contact: config.contact,
      title: `RIPOTI KUU YA PAMOJA YA SHUGHULI ZA SEKRETARIETI ZOTE ZA CNMS KWA MWEZI WA ${monthLabelUp(
        selectedMonth
      )}`,
      sections,
      prepared: [
        {
          name: 'MICHAEL FABIAN JIBULIKA',
          lines: ['KATIBU MKUU MTENDAJI', 'UDOSO CNMS 2026/2027'],
        },
      ],
      filename: `Ripoti_Kuu_Pamoja_CNMS_${selectedMonth}.docx`,
    };

    const blob = await generateReportDOCX(model);
    downloadBlob(model.filename, blob);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 text-xs font-bold uppercase tracking-wider border border-blue-400/20">
            <Sparkles size={14} className="text-amber-400" /> Jopo la Katibu Mkuu Mtendaji
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ripoti Kuu ya Pamoja (Master Merged Report)
          </h2>
          <p className="text-blue-100/80 text-sm max-w-2xl leading-relaxed">
            Katibu Mkuu Mtendaji (Michael Fabian Jibulika) anaweza kuunganisha
            ripoti za sekretarieti zote 8 kwa mbofyo mmoja tu! Taarifa zote
            zinapangwa kiitifaki na kuwa faili moja rasmi la PDF au Word tayari
            kwa kuwasilisha kwa uongozi mkuu na serikali ya chuo.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch gap-3 shrink-0">
          <button
            onClick={handleDownloadMasterPDF}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-slate-100 text-blue-950 font-bold text-xs shadow-lg transition-all"
          >
            <Download size={16} className="text-rose-600" />
            Pakua Master PDF
          </button>
          <button
            onClick={handleDownloadMasterDOCX}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg transition-all"
          >
            <Download size={16} />
            Pakua Word (.docx)
          </button>
        </div>
      </div>

      {/* Control & Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Month selector card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400 block">
              Mwezi wa Ripoti:
            </span>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="mt-1 font-bold text-slate-800 text-base bg-transparent border-none outline-none cursor-pointer"
            >
              {[
                '2026-08',
                '2026-09',
                '2026-10',
                '2026-11',
                '2026-12',
                '2027-01',
                '2027-02',
                '2027-03',
                '2027-04',
                '2027-05',
                '2027-06',
                '2027-07',
              ].map((m) => {
                const [y, mm] = m.split('-');
                const mName = SW_MONTHS[parseInt(mm, 10) - 1];
                return (
                  <option key={m} value={m}>
                    {mName} {y}
                  </option>
                );
              })}
            </select>
          </div>
          <Calendar size={24} className="text-blue-600" />
        </div>

        {/* Submitted offices */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400 block">
              Sekretarieti Zilizowasilisha:
            </span>
            <span className="text-2xl font-extrabold text-emerald-600">
              {submittedCount} / {officeOrder.length}
            </span>
          </div>
          <CheckCircle2 size={24} className="text-emerald-500" />
        </div>

        {/* Total Activities recorded */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400 block">
              Jumla ya Matukio ya Mwezi:
            </span>
            <span className="text-2xl font-extrabold text-blue-700">
              {totalActivities} Shughuli
            </span>
          </div>
          <Layers size={24} className="text-blue-600" />
        </div>
      </div>

      {/* Breakdown per secretariat */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 text-sm">
            Hali ya Ripoti za Sekretarieti Zote 8 ({monthLabelUp(selectedMonth)})
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Mpangilio wa Itifaki ya UDOSO-CNMS
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {sectionsData.map((sec, index) => (
            <div
              key={sec.secId}
              className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">
                      {sec.name}
                    </h4>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase">
                      {sec.short}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Shughuli zilizorekodiwa: {sec.rows.length}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {sec.isSubmitted ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    <CheckCircle2 size={13} /> Imewasilishwa
                  </span>
                ) : sec.rows.length > 0 ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                    <Clock size={13} /> Ina rasimu ({sec.rows.length})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-medium">
                    Bado haijajazwa
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
