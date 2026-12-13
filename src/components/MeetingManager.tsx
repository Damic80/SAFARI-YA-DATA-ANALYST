import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Download,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  FileText,
  UserCheck,
  Search,
  PenTool,
  Share2,
  QrCode,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Trash2,
} from 'lucide-react';
import QRCode from 'qrcode';
import {
  MeetingAttendanceSession,
  MeetingAttendee,
  LeaderUser,
  SecretariatId,
} from '../types';
import { fmtD, fmtDT, uid, downloadDataUrl } from '../utils';
import { generateMeetingAttendancePDF } from '../documentGenerator';
import { downloadBlob } from '../utils';
import { SignaturePad } from './SignaturePad';
import { SECRETARIAT_MAP } from '../constants';

interface MeetingManagerProps {
  currentUser: LeaderUser;
  meetings: MeetingAttendanceSession[];
  onSaveMeeting: (meeting: MeetingAttendanceSession) => void;
  onDeleteMeeting?: (meetingId: string) => void;
  onOpenAttendeeForm?: (meetingId: string) => void;
}

export const MeetingManager: React.FC<MeetingManagerProps> = ({
  currentUser,
  meetings,
  onSaveMeeting,
  onDeleteMeeting,
  onOpenAttendeeForm,
}) => {
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(
    meetings[0]?.id || null
  );
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSignModal, setShowSignModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // New Meeting Form State
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('Chumba cha Mikutano CNMS');
  const [newDate, setNewDate] = useState('2026-11-15');
  const [newStartTime, setNewStartTime] = useState('09:00');
  const [newEndTime, setNewEndTime] = useState('11:30');
  const [newAgenda, setNewAgenda] = useState('');
  const [newAgendaItems, setNewAgendaItems] = useState<string[]>([
    'Kufungua kikao na neno la utangulizi',
    'Tathmini na mapitio ya utekelezaji wa maazimio yaliyopita',
    'Mengineyo (A.O.B)',
  ]);
  const [currentAgendaInput, setCurrentAgendaInput] = useState('');
  const [newChairperson, setNewChairperson] = useState(
    currentUser.name + ' (' + currentUser.title + ')'
  );
  const [newSecretary, setNewSecretary] = useState('Katibu wa Kikao');
  const [targetOffice, setTargetOffice] = useState<SecretariatId>(
    currentUser.office
  );

  // Sign attendee form state
  const [attendeeName, setAttendeeName] = useState('');
  const [attendeeRegNo, setAttendeeRegNo] = useState('');
  const [attendeePhone, setAttendeePhone] = useState('');
  const [attendeeRole, setAttendeeRole] = useState('');
  const [signatureData, setSignatureData] = useState<string | null>(null);

  const activeMeeting = meetings.find((m) => m.id === selectedMeetingId) || meetings[0];

  const filteredMeetings = meetings.filter(
    (m) =>
      m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [qrType, setQrType] = useState<'attendance' | 'rsvp'>('attendance');

  // Helper to generate attendee form URL
  const getMeetingUrl = (meetingId: string, type: 'attendance' | 'rsvp' = 'attendance'): string => {
    if (typeof window === 'undefined') return '';
    // If running in development (ais-dev), use the public shared URL (ais-pre) so anyone scanning with their phone can open it without 403 error
    let baseOrigin = window.location.origin;
    if (baseOrigin.includes('ais-dev-')) {
      baseOrigin = baseOrigin.replace('ais-dev-', 'ais-pre-');
    }
    const base = baseOrigin + window.location.pathname;
    const url = new URL(base);
    if (type === 'rsvp') {
      url.searchParams.set('rsvp', meetingId);
    } else {
      url.searchParams.set('kikao', meetingId);
    }
    return url.toString();
  };

  // Generate QR code whenever QR modal is opened or active meeting or qrType changes
  useEffect(() => {
    if (showQrModal && activeMeeting) {
      const url = getMeetingUrl(activeMeeting.id, qrType);
      QRCode.toDataURL(
        url,
        {
          width: 360,
          margin: 2,
          color: {
            dark: '#0f172a',
            light: '#ffffff',
          },
        },
        (err, dataUrl) => {
          if (!err && dataUrl) {
            setQrCodeDataUrl(dataUrl);
          }
        }
      );
    }
  }, [showQrModal, activeMeeting, qrType]);

  const handleAddAgendaItem = () => {
    if (!currentAgendaInput.trim()) return;
    setNewAgendaItems([...newAgendaItems, currentAgendaInput.trim()]);
    setCurrentAgendaInput('');
  };

  const handleRemoveAgendaItem = (index: number) => {
    setNewAgendaItems(newAgendaItems.filter((_, i) => i !== index));
  };

  const handleCreateMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert('Tafadhali weka jina au dhumuni la kikao.');
      return;
    }

    // Combine any items in newAgendaItems plus extra from newAgenda text if provided
    let finalAgendaList = [...newAgendaItems];
    if (newAgenda.trim()) {
      const extraLines = newAgenda
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      extraLines.forEach((line) => {
        if (!finalAgendaList.includes(line)) {
          finalAgendaList.push(line);
        }
      });
    }

    const meeting: MeetingAttendanceSession = {
      id: uid('meet'),
      title: newTitle.trim(),
      office: targetOffice,
      location: newLocation.trim(),
      date: newDate,
      startTime: newStartTime,
      endTime: newEndTime,
      agenda: finalAgendaList.length > 0 ? finalAgendaList : undefined,
      chairperson: newChairperson.trim(),
      secretary: newSecretary.trim(),
      createdById: currentUser.id,
      createdByName: currentUser.name,
      createdAt: Date.now(),
      status: 'active',
      allowManualEntry: true,
      attendees: [],
    };

    onSaveMeeting(meeting);
    setSelectedMeetingId(meeting.id);
    setShowCreateModal(false);

    // Reset fields
    setNewTitle('');
    setNewAgenda('');
    setNewAgendaItems([
      'Kufungua kikao na neno la utangulizi',
      'Tathmini na mapitio ya utekelezaji wa maazimio yaliyopita',
      'Mengineyo (A.O.B)',
    ]);
    setCurrentAgendaInput('');
  };

  const handleAddAttendee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMeeting) return;
    if (!attendeeName.trim()) {
      alert('Tafadhali weka jina la mjumbe anayehudhuria.');
      return;
    }

    const newAttendee: MeetingAttendee = {
      id: uid('att'),
      name: attendeeName.trim(),
      regNumber: attendeeRegNo.trim(),
      phone: attendeePhone.trim(),
      titleOrRole: attendeeRole.trim() || 'Mjumbe',
      signatureDataUrl: signatureData || undefined,
      signedAt: Date.now(),
      signedMethod: signatureData ? 'digital' : 'in_person',
    };

    const updated: MeetingAttendanceSession = {
      ...activeMeeting,
      attendees: [...activeMeeting.attendees, newAttendee],
    };

    onSaveMeeting(updated);

    // Reset attendee form
    setAttendeeName('');
    setAttendeeRegNo('');
    setAttendeePhone('');
    setAttendeeRole('');
    setSignatureData(null);
    setShowSignModal(false);
  };

  const handleDownloadPDF = async () => {
    if (!activeMeeting) return;
    const secName =
      SECRETARIAT_MAP[activeMeeting.office]?.name || 'OFISI YA GAVANA';
    const blob = await generateMeetingAttendancePDF(activeMeeting, secName);
    downloadBlob(
      `Fomu_ya_Mahudhurio_${activeMeeting.title.replace(/[^\w]/g, '_')}.pdf`,
      blob
    );
  };

  const handleCopyLink = () => {
    if (!activeMeeting) return;
    const url = getMeetingUrl(activeMeeting.id, qrType);
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleShareWhatsApp = () => {
    if (!activeMeeting) return;
    const url = getMeetingUrl(activeMeeting.id, qrType);
    const text =
      qrType === 'rsvp'
        ? `*UDOSO - CNMS TAARIFA YA KIKAO & MAOMBI YA RUHUSA*\n\nKikao: *${activeMeeting.title}*\nMahali: ${activeMeeting.location}\nTarehe: ${fmtD(activeMeeting.date)} (${activeMeeting.startTime} - ${activeMeeting.endTime})\n\nWajumbe mnaombwa kufungua kiungo hiki kuona taarifa za kikao na kuthibitisha kushiriki au kuomba ruhusa:\n${url}`
        : `*UDOSO - CNMS FOMU YA MAHUDHURIO YA KIKAO*\n\nKikao: *${activeMeeting.title}*\nMahali: ${activeMeeting.location}\nTarehe: ${fmtD(activeMeeting.date)} (${activeMeeting.startTime} - ${activeMeeting.endTime})\n\nWajumbe wote mnaombwa kufungua kiungo hiki na kusaini mahudhurio yenu:\n${url}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleDownloadQRCode = () => {
    if (!qrCodeDataUrl || !activeMeeting) return;
    downloadDataUrl(
      `QRCode_Mahudhurio_${activeMeeting.title.replace(/[^\w]/g, '_')}.png`,
      qrCodeDataUrl
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Users size={22} />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Usimamizi wa Mahudhurio ya Vikao (Attendance Forms & QR Code)
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Kila kiongozi anaweza kutengeneza fomu rasmi ya kikao, kutengeneza QR
            Code ya kuskaniwa mara moja kwa simu, na kuwezesha wajumbe kusaini
            moja kwa moja au kupakua PDF rasmi.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all shrink-0"
        >
          <Plus size={16} />
          Tengeneza Fomu ya Kikao Kipya
        </button>
      </div>

      {/* Main Split: Meetings List on Left, Active Session on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Sessions List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 className="font-bold text-slate-800 text-sm">
              Orodha ya Vikao Vilivyopo ({filteredMeetings.length})
            </h3>
          </div>

          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Tafuta jina la kikao..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1">
            {filteredMeetings.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400 italic">
                Hakuna kikao kilichopatikana.
              </div>
            ) : (
              filteredMeetings.map((m) => {
                const isSelected = m.id === (activeMeeting?.id || selectedMeetingId);
                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMeetingId(m.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                        : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-200/60 text-slate-700">
                        {SECRETARIAT_MAP[m.office]?.short || 'CNMS'}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {fmtD(m.date)}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-800 text-xs mt-2 line-clamp-2">
                      {m.title}
                    </h4>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100/60 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {m.location.slice(0, 16)}...
                      </span>
                      <span className="font-bold text-blue-700">
                        {m.attendees.length} waliosaini
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Active Meeting Details & Attendee Registry */}
        <div className="lg:col-span-8 space-y-6">
          {activeMeeting ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
              {/* Meeting Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase">
                    {SECRETARIAT_MAP[activeMeeting.office]?.name ||
                      'OFISI YA GAVANA'}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mt-2">
                    {activeMeeting.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-2">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Calendar size={14} className="text-blue-600" />
                      {fmtD(activeMeeting.date)}
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock size={14} className="text-amber-600" />
                      {activeMeeting.startTime} - {activeMeeting.endTime}
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <MapPin size={14} className="text-rose-600" />
                      {activeMeeting.location}
                    </span>
                  </div>
                </div>

                {/* Header Action Buttons: QR Code, PDF, Sign */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {/* QR Code generator trigger button */}
                  <button
                    onClick={() => setShowQrModal(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs border border-purple-200 shadow-xs transition-all"
                    title="Tengeneza QR Code ya kuskaniwa"
                  >
                    <QrCode size={16} /> QR Code ya Kikao
                  </button>

                  <button
                    onClick={handleDownloadPDF}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-bold text-xs shadow-xs"
                  >
                    <Download size={14} /> Fomu ya PDF
                  </button>

                  <button
                    onClick={() => setShowSignModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                  >
                    <PenTool size={14} /> Saini Hapa
                  </button>
                </div>
              </div>

              {/* Leadership info & Agenda */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl text-xs border border-slate-100">
                <div>
                  <span className="font-bold text-slate-500 uppercase text-[10px] block">
                    Mwenyekiti wa Kikao:
                  </span>
                  <p className="font-semibold text-slate-800 text-sm mt-0.5">
                    {activeMeeting.chairperson}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-slate-500 uppercase text-[10px] block">
                    Katibu wa Kikao:
                  </span>
                  <p className="font-semibold text-slate-800 text-sm mt-0.5">
                    {activeMeeting.secretary}
                  </p>
                </div>
                {activeMeeting.agenda && (
                  <div className="sm:col-span-2 pt-2 border-t border-slate-200/50 space-y-1.5">
                    <span className="font-bold text-slate-700 uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                      <FileText size={13} className="text-blue-600" />
                      Ajenda Zilizopangwa ({Array.isArray(activeMeeting.agenda) ? activeMeeting.agenda.length : 'Orodha'}):
                    </span>
                    {Array.isArray(activeMeeting.agenda) ? (
                      <ol className="list-decimal list-inside space-y-1 bg-white p-3 rounded-xl border border-slate-200/70 text-slate-800 text-xs font-medium">
                        {activeMeeting.agenda.map((item, idx) => (
                          <li key={idx} className="leading-relaxed">
                            <span className="font-semibold text-slate-900">{item}</span>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="text-slate-700 mt-1 whitespace-pre-wrap leading-relaxed bg-white p-3 rounded-xl border border-slate-200/70">
                        {activeMeeting.agenda}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Quick Attendee Access Bar */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/70 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-600 text-white shrink-0">
                    <QrCode size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">
                      Kiungo na QR Code ya Kusaini Wajumbe
                    </h4>
                    <p className="text-[11px] text-slate-600">
                      Wajumbe wanaweza kuskani QR Code au kufungua kiungo hiki kwenye simu zao na kusaini!
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setShowQrModal(true)}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-blue-300 text-blue-700 text-xs font-bold flex items-center gap-1.5"
                  >
                    <QrCode size={13} /> Fungua QR Code
                  </button>
                  <button
                    onClick={handleShareWhatsApp}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                  >
                    <Share2 size={13} /> Tuma WhatsApp
                  </button>
                </div>
              </div>

              {/* Attendees Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 text-base flex items-center gap-2">
                    <UserCheck size={18} className="text-emerald-600" />
                    Wajumbe Waliohudhuria ({activeMeeting.attendees.length})
                  </h4>
                  <span className="text-xs text-slate-400">
                    Wajumbe waliosaini kidijitali au kuthibitishwa
                  </span>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100/80 text-[10px] font-bold uppercase tracking-wider text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="p-3 w-10 text-center">S/N</th>
                        <th className="p-3">Jina la Mjumbe</th>
                        <th className="p-3">Cheo / Nafasi</th>
                        <th className="p-3">Namba ya Simu</th>
                        <th className="p-3">Reg Number</th>
                        <th className="p-3 text-center">Sahihi</th>
                        <th className="p-3 text-right">Muda</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {activeMeeting.attendees.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="p-8 text-center text-slate-400 italic"
                          >
                            Bado hakuna mjumbe aliyesaini mahudhurio ya kikao hiki.
                            Bonyeza "Saini Hapa" au fungua QR Code wajumbe waskani!
                          </td>
                        </tr>
                      ) : (
                        activeMeeting.attendees.map((att, i) => (
                          <tr key={att.id} className="hover:bg-slate-50/70">
                            <td className="p-3 text-center font-bold text-slate-400">
                              {i + 1}
                            </td>
                            <td className="p-3 font-bold text-slate-900">
                              {att.name}
                            </td>
                            <td className="p-3 text-slate-600">
                              {att.titleOrRole || '-'}
                            </td>
                            <td className="p-3 font-mono">{att.phone || '-'}</td>
                            <td className="p-3 font-mono">
                              {att.regNumber || '-'}
                            </td>
                            <td className="p-3 text-center">
                              {att.signatureDataUrl ? (
                                <img
                                  src={att.signatureDataUrl}
                                  alt="Sahihi"
                                  className="h-8 max-w-[80px] object-contain mx-auto"
                                />
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                  <CheckCircle2 size={12} /> Imethibitishwa
                                </span>
                              )}
                            </td>
                            <td className="p-3 text-right text-slate-400 text-[11px]">
                              {fmtDT(att.signedAt)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Wajumbe Walioomba Ruhusa na Majibu ya RSVP */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <Users size={16} className="text-purple-600" />
                    Uthibitisho wa Ushiriki & Maombi ya Ruhusa (RSVP: {activeMeeting.rsvps?.length || 0})
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    Wajumbe walioskani QR Code ya taarifa na kuomba ruhusa
                  </span>
                </div>

                {(!activeMeeting.rsvps || activeMeeting.rsvps.length === 0) ? (
                  <div className="p-4 rounded-xl bg-slate-50 text-center text-xs text-slate-400 italic border border-slate-200/60">
                    Bado hakuna mjumbe aliyetuma ombi la ruhusa au uthibitisho kupitia QR Code.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeMeeting.rsvps.map((rsvp) => (
                      <div
                        key={rsvp.id}
                        className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2 ${
                          rsvp.status === 'attending'
                            ? 'bg-emerald-50/60 border-emerald-200'
                            : 'bg-amber-50/60 border-amber-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h5 className="font-bold text-xs text-slate-900">
                              {rsvp.name}
                            </h5>
                            <p className="text-[11px] text-slate-600">
                              {rsvp.titleOrRole} {rsvp.phone ? `• ${rsvp.phone}` : ''}
                            </p>
                          </div>
                          <span
                            className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                              rsvp.status === 'attending'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {rsvp.status === 'attending' ? 'Atakuwepo' : 'Ameomba Ruhusa'}
                          </span>
                        </div>

                        {rsvp.reason && (
                          <div className="p-2 rounded-lg bg-white/80 border border-amber-200 text-xs text-slate-700 italic">
                            <strong>Sababu ya Ruhusa:</strong> "{rsvp.reason}"
                          </div>
                        )}

                        <span className="text-[10px] text-slate-400 text-right">
                          {fmtDT(rsvp.submittedAt)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 italic">
              Chagua kikao kutoka orodha ya kushoto au bonyeza "Tengeneza Fomu ya
              Kikao Kipya".
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: QR Code Generator & Attendance / RSVP Modal */}
      {showQrModal && activeMeeting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 border border-slate-200 space-y-4 my-8 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="text-left">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
                  QR Code ya Kikao
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  Chagua Aina ya QR Code
                </h3>
              </div>
              <button
                onClick={() => setShowQrModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm px-2 py-1"
              >
                ✕
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl">
              <button
                type="button"
                onClick={() => setQrType('attendance')}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all ${
                  qrType === 'attendance'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Kusaini Mahudhurio
              </button>
              <button
                type="button"
                onClick={() => setQrType('rsvp')}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all ${
                  qrType === 'rsvp'
                    ? 'bg-white text-purple-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2. Taarifa & Kuomba Ruhusa
              </button>
            </div>

            {/* QR Code Container */}
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
              {qrCodeDataUrl ? (
                <div className="p-3 bg-white rounded-2xl shadow-md border border-slate-200">
                  <img
                    src={qrCodeDataUrl}
                    alt="QR Code ya Kikao"
                    className="w-52 h-52 object-contain"
                  />
                </div>
              ) : (
                <div className="w-52 h-52 flex items-center justify-center text-slate-400 text-xs">
                  Inatengeneza QR Code...
                </div>
              )}

              <p className="text-xs font-bold text-slate-800 mt-2.5">
                {activeMeeting.title}
              </p>
              <p className="text-[11px] text-slate-500">
                {qrType === 'attendance'
                  ? 'Wajumbe watafungua fomu ya kusaini kidijitali'
                  : 'Wajumbe wataona taarifa za kikao na kuthibitisha/kuomba ruhusa'}
              </p>
            </div>

            {/* Direct Link Box */}
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-bold uppercase text-slate-500">
                Kiungo cha Moja kwa Moja (Direct Link):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={getMeetingUrl(activeMeeting.id, qrType)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono text-slate-600 outline-none"
                />
                <button
                  onClick={handleCopyLink}
                  className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shrink-0 font-bold text-xs flex items-center gap-1 shadow-sm"
                  title="Nakili Kiungo"
                >
                  {copiedLink ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              {copiedLink && (
                <p className="text-[11px] text-emerald-600 font-bold">
                  ✓ Kiungo kimenakiliwa kwenye clipboard yako!
                </p>
              )}
            </div>

            {/* Actions: Download QR, WhatsApp Share */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={handleDownloadQRCode}
                className="py-2.5 px-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <Download size={14} /> Pakua QR Code
              </button>

              <button
                onClick={handleShareWhatsApp}
                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Share2 size={14} /> Tuma WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Create Meeting Form */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200 space-y-6 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">
                Tengeneza Fomu ya Kikao Kipya
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                Funga
              </button>
            </div>

            <form onSubmit={handleCreateMeeting} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Jina la Kikao / Dhumuni Kuu
                </label>
                <input
                  type="text"
                  required
                  placeholder="Mfano: Kikao cha Kamati ya Utendaji (EXCOM) - Novemba 2026"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Ofisi / Sekretarieti
                  </label>
                  <select
                    value={targetOffice}
                    onChange={(e) =>
                      setTargetOffice(e.target.value as SecretariatId)
                    }
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {Object.values(SECRETARIAT_MAP).map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.short}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Mahali Kilipofanyika (Location)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Mfano: Chumba 12, Utawala CNMS"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Tarehe (Mwezi wa 11)
                  </label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Saa ya Kuanza
                  </label>
                  <input
                    type="time"
                    required
                    value={newStartTime}
                    onChange={(e) => setNewStartTime(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Saa ya Kumaliza
                  </label>
                  <input
                    type="time"
                    required
                    value={newEndTime}
                    onChange={(e) => setNewEndTime(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Mwenyekiti wa Kikao
                  </label>
                  <input
                    type="text"
                    required
                    value={newChairperson}
                    onChange={(e) => setNewChairperson(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Katibu wa Kikao
                  </label>
                  <input
                    type="text"
                    required
                    value={newSecretary}
                    onChange={(e) => setNewSecretary(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                  />
                </div>
              </div>

              {/* Agenda Array Builder */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase text-slate-700">
                    Ajenda za Kikao (Agenda Items: {newAgendaItems.length})
                  </label>
                  <span className="text-[11px] text-blue-600 font-semibold">
                    Ongeza au futa ajenda kwa kila kipengele
                  </span>
                </div>

                {/* Input for adding a new agenda item */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Weka kipengele cha ajenda (mfano: 1. Tathmini ya fedha za semesta)..."
                    value={currentAgendaInput}
                    onChange={(e) => setCurrentAgendaInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddAgendaItem();
                      }
                    }}
                    className="flex-1 p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddAgendaItem}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs"
                  >
                    <Plus size={14} /> Ongeza
                  </button>
                </div>

                {/* List of current agenda items */}
                {newAgendaItems.length > 0 ? (
                  <div className="space-y-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 max-h-44 overflow-y-auto">
                    {newAgendaItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white border border-slate-200 text-xs group hover:border-slate-300"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="font-semibold text-slate-800 truncate">
                            {item}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAgendaItem(idx)}
                          className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Futa ajenda hii"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400 italic bg-slate-50 p-3 rounded-xl border text-center">
                    Bado hujaweka ajenda yoyote. Weka hapo juu na ubonyeze "Ongeza".
                  </p>
                )}

                {/* Additional notes/text area if needed */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Maelezo ya Ziada ya Ajenda (Hiari):
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Maelezo mengineyo au muktadha wa ziada kuhusu ajenda za kikao..."
                    value={newAgenda}
                    onChange={(e) => setNewAgenda(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md"
                >
                  Tengeneza Fomu ya Kikao
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: In-Person Sign Attendance / Add Attendee */}
      {showSignModal && activeMeeting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Saini Fomu ya Mahudhurio
                </h3>
                <p className="text-xs text-slate-500">
                  {activeMeeting.title} • {activeMeeting.location}
                </p>
              </div>
              <button
                onClick={() => setShowSignModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                Funga
              </button>
            </div>

            <form onSubmit={handleAddAttendee} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Jina Kamili la Mhudhuriaji
                </label>
                <input
                  type="text"
                  required
                  placeholder="Mfano: Agness Mwakalinga"
                  value={attendeeName}
                  onChange={(e) => setAttendeeName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Cheo / Nafasi
                  </label>
                  <input
                    type="text"
                    placeholder="Mfano: Mjumbe / CR / Katibu"
                    value={attendeeRole}
                    onChange={(e) => setAttendeeRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Namba ya Simu
                  </label>
                  <input
                    type="tel"
                    placeholder="Mfano: 0712345678"
                    value={attendeePhone}
                    onChange={(e) => setAttendeePhone(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Registration Number (Reg No - Si lazima)
                </label>
                <input
                  type="text"
                  placeholder="Mfano: T/UDOM/2024/01234"
                  value={attendeeRegNo}
                  onChange={(e) => setAttendeeRegNo(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                />
              </div>

              {/* Digital Signature Pad */}
              <div className="space-y-1 pt-1">
                <span className="block text-xs font-bold uppercase text-slate-600">
                  Saini Yako Hapa Chini (Kidole au Mouse):
                </span>
                <SignaturePad
                  title="Saini Kidijitali (Touch / Mouse)"
                  onSave={(dataUrl) => {
                    setSignatureData(dataUrl);
                  }}
                />
                {signatureData && (
                  <p className="text-xs text-emerald-600 font-bold mt-1 flex items-center gap-1">
                    <CheckCircle2 size={13} /> Sahihi imerekodiwa!
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowSignModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                >
                  Thibitisha Mahudhurio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
