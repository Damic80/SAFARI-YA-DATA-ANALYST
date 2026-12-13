import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Download,
  Calendar,
  Send,
  Trash2,
  Edit2,
  CheckCircle,
  FileCheck,
  Building,
  Search,
  Filter,
} from 'lucide-react';
import {
  LeaderUser,
  ReportEntry,
  SecretariatId,
  ReportSubmission,
  SystemConfig,
} from '../types';
import { fmtD, monthLabelUp, uid, downloadBlob } from '../utils';
import { generateReportPDF, generateReportDOCX } from '../documentGenerator';
import { SECRETARIAT_MAP, SW_MONTHS, HATUA_SUGGESTIONS } from '../constants';

interface ReportManagerProps {
  currentUser: LeaderUser;
  reports: ReportEntry[];
  submissions: ReportSubmission[];
  config: SystemConfig;
  onSaveReport: (report: ReportEntry) => void;
  onDeleteReport: (reportId: string) => void;
  onSubmitReport: (submission: ReportSubmission) => void;
  allLeaders: LeaderUser[];
}

export const ReportManager: React.FC<ReportManagerProps> = ({
  currentUser,
  reports,
  submissions,
  config,
  onSaveReport,
  onDeleteReport,
  onSubmitReport,
  allLeaders,
}) => {
  // Default to November 2026 as explicitly requested by the user
  const [selectedMonth, setSelectedMonth] = useState('2026-11');
  const [selectedOffice, setSelectedOffice] = useState<string>(currentUser.office);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterHatua, setFilterHatua] = useState('all');

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingReport, setEditingReport] = useState<ReportEntry | null>(null);

  // Form states - default date inside November 2026
  const [entryDate, setEntryDate] = useState('2026-11-15');
  const [formOffice, setFormOffice] = useState<SecretariatId>(currentUser.office);
  const [tukio, setTukio] = useState('');
  const [utekelezaji, setUtekelezaji] = useState('');
  const [hatua, setHatua] = useState('Zoezi limekamilika');
  const [includeSignatureInReport, setIncludeSignatureInReport] = useState(true);
  const [includeStampInReport, setIncludeStampInReport] = useState(true);

  // Filter reports by office, month, search query, and hatua
  const filteredReports = reports
    .filter((r) => {
      const matchMonth = r.date.startsWith(selectedMonth);
      const matchOffice =
        selectedOffice === 'all' ? true : r.office === selectedOffice;
      const matchSearch =
        searchQuery === '' ||
        r.tukio.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.utekelezaji.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.hatua.toLowerCase().includes(searchQuery.toLowerCase());
      const matchHatua =
        filterHatua === 'all' || r.hatua === filterHatua;

      return matchMonth && matchOffice && matchSearch && matchHatua;
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  const submissionKey = `${selectedMonth}_${selectedOffice}`;
  const currentSubmission = submissions.find((s) => s.id === submissionKey);
  const officeMeta = SECRETARIAT_MAP[selectedOffice];

  const handleOpenAdd = () => {
    setEditingReport(null);
    setEntryDate('2026-11-15');
    setFormOffice(
      selectedOffice !== 'all' ? (selectedOffice as SecretariatId) : currentUser.office
    );
    setTukio('');
    setUtekelezaji('');
    setHatua('Zoezi limekamilika');
    setShowAddModal(true);
  };

  const handleOpenEdit = (rep: ReportEntry) => {
    setEditingReport(rep);
    setEntryDate(rep.date);
    setFormOffice(rep.office);
    setTukio(rep.tukio);
    setUtekelezaji(rep.utekelezaji);
    setHatua(rep.hatua);
    setShowAddModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tukio.trim() || !utekelezaji.trim()) {
      alert('Tafadhali jaza taarifa za tukio na utekelezaji.');
      return;
    }

    const report: ReportEntry = {
      id: editingReport ? editingReport.id : uid('rep'),
      office: formOffice,
      date: entryDate,
      tukio: tukio.trim(),
      utekelezaji: utekelezaji.trim(),
      hatua: hatua.trim() || 'Kwa taarifa',
      by: currentUser.id,
      byName: currentUser.name,
      at: Date.now(),
    };

    onSaveReport(report);
    setShowAddModal(false);
  };

  const handleDownloadPDF = async () => {
    const targetOfficeId =
      selectedOffice !== 'all' ? (selectedOffice as SecretariatId) : currentUser.office;
    const currentMeta = SECRETARIAT_MAP[targetOfficeId];
    const leadersInOffice = allLeaders.filter((l) => l.office === targetOfficeId);
    const preparedList = leadersInOffice.map((l) => ({
      name: l.name.toUpperCase(),
      lines: [l.title.toUpperCase(), 'UDOSO CNMS 2026/2027'],
    }));

    if (preparedList.length === 0) {
      preparedList.push({
        name: currentUser.name.toUpperCase(),
        lines: [currentUser.title.toUpperCase(), 'UDOSO CNMS 2026/2027'],
      });
    }

    const model = {
      orgLines: [
        'CHUO KIKUU CHA DODOMA',
        'NDAKI YA SAYANSI ASILIA NA HISABATI (CNMS)',
        'SERIKALI YA WANAFUNZI (UDOSO)',
        currentMeta?.name.toUpperCase() || 'SEKRETARIETI',
      ],
      contact: config.contact,
      title: `RIPOTI YA SHUGHULI ZA ${currentMeta?.name.toUpperCase()} KWA MWEZI WA ${monthLabelUp(
        selectedMonth
      )}`,
      sections: [
        {
          rows: filteredReports.map((r) => ({
            date: fmtD(r.date),
            tukio: r.tukio,
            utekelezaji: r.utekelezaji,
            hatua: r.hatua,
          })),
        },
      ],
      prepared: preparedList,
      filename: `Ripoti_${targetOfficeId}_${selectedMonth}.pdf`,
      signatureUrl: includeSignatureInReport ? (currentUser.sig || undefined) : undefined,
      stampUrl: includeStampInReport ? (currentMeta?.stamp || undefined) : undefined,
    };

    const blob = await generateReportPDF(
      model,
      config.logo_udom || undefined,
      config.logo_udoso || undefined
    );
    downloadBlob(model.filename, blob);
  };

  const handleDownloadDOCX = async () => {
    const targetOfficeId =
      selectedOffice !== 'all' ? (selectedOffice as SecretariatId) : currentUser.office;
    const currentMeta = SECRETARIAT_MAP[targetOfficeId];
    const leadersInOffice = allLeaders.filter((l) => l.office === targetOfficeId);
    const preparedList = leadersInOffice.map((l) => ({
      name: l.name.toUpperCase(),
      lines: [l.title.toUpperCase(), 'UDOSO CNMS 2026/2027'],
    }));

    const model = {
      orgLines: [
        'CHUO KIKUU CHA DODOMA',
        'NDAKI YA SAYANSI ASILIA NA HISABATI (CNMS)',
        'SERIKALI YA WANAFUNZI (UDOSO)',
        currentMeta?.name.toUpperCase() || 'SEKRETARIETI',
      ],
      contact: config.contact,
      title: `RIPOTI YA SHUGHULI ZA ${currentMeta?.name.toUpperCase()} KWA MWEZI WA ${monthLabelUp(
        selectedMonth
      )}`,
      sections: [
        {
          rows: filteredReports.map((r) => ({
            date: fmtD(r.date),
            tukio: r.tukio,
            utekelezaji: r.utekelezaji,
            hatua: r.hatua,
          })),
        },
      ],
      prepared: preparedList,
      filename: `Ripoti_${targetOfficeId}_${selectedMonth}.docx`,
    };

    const blob = await generateReportDOCX(model);
    downloadBlob(model.filename, blob);
  };

  const handleSubmitToKatibuMkuu = () => {
    if (filteredReports.length === 0) {
      alert('Huwezi kuwasilisha ripoti isiyo na shughuli yoyote.');
      return;
    }

    const targetOfficeId =
      selectedOffice !== 'all' ? (selectedOffice as SecretariatId) : currentUser.office;
    const leadersInOffice = allLeaders.filter((l) => l.office === targetOfficeId);
    const sub: ReportSubmission = {
      id: `${selectedMonth}_${targetOfficeId}`,
      month: selectedMonth,
      office: targetOfficeId,
      status: 'submitted',
      at: Date.now(),
      by: currentUser.id,
      byName: currentUser.name,
      rows: filteredReports.map((r) => ({
        date: r.date,
        tukio: r.tukio,
        utekelezaji: r.utekelezaji,
        hatua: r.hatua,
      })),
      prepared: leadersInOffice.map((l) => ({
        name: l.name,
        title: l.title,
      })),
    };

    onSubmitReport(sub);
    alert(
      `Ripoti ya mwezi ${monthLabelUp(
        selectedMonth
      )} imewasilishwa rasmi kwa Katibu Mkuu Mtendaji (Michael Fabian Jibulika)!`
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-700">
              <FileText size={22} />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Ujazaji na Usimamizi wa Ripoti za Shughuli
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Rekodi matukio ya kila siku (S/N, TAREHE, TUKIO, UTEKELEZAJI, HATUA)
            yakiwemo ya Mwezi wa 11 (Novemba 2026) na kupakua ripoti safi za PDF
            na Word.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Sahihi na Mhuri Toggles */}
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
            <label className="flex items-center gap-1.5 cursor-pointer hover:text-blue-700">
              <input
                type="checkbox"
                checked={includeSignatureInReport}
                onChange={(e) => setIncludeSignatureInReport(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-blue-600 focus:ring-blue-500"
              />
              <span>Weka Sahihi</span>
            </label>
            <span className="text-slate-300">|</span>
            <label className="flex items-center gap-1.5 cursor-pointer hover:text-blue-700">
              <input
                type="checkbox"
                checked={includeStampInReport}
                onChange={(e) => setIncludeStampInReport(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-blue-600 focus:ring-blue-500"
              />
              <span>Weka Mhuri</span>
            </label>
          </div>

          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all"
          >
            <Plus size={16} /> Rekodi Shughuli Mpya
          </button>
          <button
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-bold text-xs shadow-sm"
          >
            <Download size={14} /> PDF
          </button>
          <button
            onClick={handleDownloadDOCX}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-bold text-xs shadow-sm"
          >
            <Download size={14} /> Word (.docx)
          </button>
        </div>
      </div>

      {/* Advanced Filter Bar */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Office selector */}
            <div className="flex items-center gap-2">
              <Building size={16} className="text-slate-500" />
              <select
                value={selectedOffice}
                onChange={(e) => setSelectedOffice(e.target.value)}
                className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 outline-none"
              >
                <option value="all">Sekretarieti Zote</option>
                {Object.values(SECRETARIAT_MAP).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.short})
                  </option>
                ))}
              </select>
            </div>

            {/* Month selector - default to November 2026 */}
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-slate-500" />
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 outline-none"
              >
                {[
                  '2026-11',
                  '2026-10',
                  '2026-09',
                  '2026-08',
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

            {/* Status / Hatua Filter */}
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-slate-500" />
              <select
                value={filterHatua}
                onChange={(e) => setFilterHatua(e.target.value)}
                className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 outline-none"
              >
                <option value="all">Hatua Zote</option>
                {HATUA_SUGGESTIONS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submission Action */}
          <div className="flex items-center gap-3">
            {currentSubmission ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold">
                <CheckCircle size={14} /> Imewasilishwa kwa Katibu Mkuu
              </div>
            ) : (
              selectedOffice !== 'all' && (
                <button
                  onClick={handleSubmitToKatibuMkuu}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
                >
                  <Send size={14} /> Wasilisha kwa Katibu Mkuu
                </button>
              )
            )}
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Tafuta shughuli kwa neno kuu (tukio, maelezo au hatua)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Reports Table View */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">
              Orodha ya Shughuli -{' '}
              {selectedOffice === 'all'
                ? 'Sekretarieti Zote'
                : officeMeta?.name}{' '}
              ({monthLabelUp(selectedMonth)})
            </h3>
            <p className="text-xs text-slate-500">
              Jumla ya matukio yaliyorekodiwa: {filteredReports.length}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200">
              <tr>
                <th className="p-3 w-12 text-center">S/N</th>
                <th className="p-3 w-28">Tarehe</th>
                <th className="p-3 w-32">Ofisi</th>
                <th className="p-3 w-56">Tukio</th>
                <th className="p-3">Utekelezaji</th>
                <th className="p-3 w-36">Hatua</th>
                <th className="p-3 w-20 text-center">Vitendo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredReports.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-10 text-center text-slate-400 italic"
                  >
                    Hakuna shughuli zilizorekodiwa kwa vigezo hivi ({monthLabelUp(
                      selectedMonth
                    )}). Bonyeza "Rekodi Shughuli Mpya" kuongeza tukio la mwezi huu.
                  </td>
                </tr>
              ) : (
                filteredReports.map((r, i) => (
                  <tr key={r.id} className="hover:bg-slate-50/70">
                    <td className="p-3 text-center font-bold text-slate-400">
                      {i + 1}
                    </td>
                    <td className="p-3 font-semibold text-slate-900 whitespace-nowrap">
                      {fmtD(r.date)}
                    </td>
                    <td className="p-3">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 text-[10px] font-bold uppercase">
                        {SECRETARIAT_MAP[r.office]?.short || r.office}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-slate-800 leading-snug">
                      {r.tukio}
                    </td>
                    <td className="p-3 text-slate-700 leading-relaxed">
                      {r.utekelezaji}
                    </td>
                    <td className="p-3">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold text-[11px]">
                        {r.hatua}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(r)}
                          className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"
                          title="Hariri"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => {
                            if (
                              confirm(
                                'Una uhakika unataka kufuta rekodi hii ya shughuli?'
                              )
                            ) {
                              onDeleteReport(r.id);
                            }
                          }}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                          title="Futa"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Add/Edit Entry with explicit date picker */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8 border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                {editingReport ? 'Hariri Shughuli' : 'Rekodi Shughuli Mpya'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                Funga
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Explicit Date Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Tarehe ya Tukio (Chagua Tarehe Sahihi)
                  </label>
                  <input
                    type="date"
                    required
                    value={entryDate}
                    onChange={(e) => setEntryDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                {/* Office Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Sekretarieti / Ofisi
                  </label>
                  <select
                    value={formOffice}
                    onChange={(e) => setFormOffice(e.target.value as SecretariatId)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    {Object.values(SECRETARIAT_MAP).map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.short}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Tukio (Kichwa / Shughuli Ilivyofanyika)
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Mfano: Kikao cha tathmini ya usafi na vifaa vya afya CNMS"
                  value={tukio}
                  onChange={(e) => setTukio(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Utekelezaji (Maelezo ya Kina ya Utekelezaji)
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Eleza jinsi shughuli ilivyofanyika, ofisi zilizoshirikishwa na matokeo yaliyopatikana..."
                  value={utekelezaji}
                  onChange={(e) => setUtekelezaji(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Hatua (Hali ya Shughuli)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Mfano: Zoezi limekamilika"
                    value={hatua}
                    onChange={(e) => setHatua(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <select
                    onChange={(e) => setHatua(e.target.value)}
                    className="p-2.5 rounded-xl border border-slate-300 text-xs bg-slate-50 text-slate-700 outline-none"
                  >
                    <option value="">Mapendekezo</option>
                    {HATUA_SUGGESTIONS.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  Hifadhi Shughuli Kwenye Mfumo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
