import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  MessageCircle,
  ArrowLeft,
  Users,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { MeetingAttendanceSession, MeetingRSVP, SystemConfig } from '../types';
import { fmtD, uid } from '../utils';
import { DEFAULT_LOGOS, SECRETARIAT_MAP } from '../constants';

interface MeetingRSVPViewProps {
  meeting: MeetingAttendanceSession;
  config: SystemConfig;
  onSubmitRSVP: (rsvp: MeetingRSVP) => void;
  onExitRSVP: () => void;
}

export const MeetingRSVPView: React.FC<MeetingRSVPViewProps> = ({
  meeting,
  config,
  onSubmitRSVP,
  onExitRSVP,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [titleOrRole, setTitleOrRole] = useState('Mjumbe');
  const [attendanceStatus, setAttendanceStatus] = useState<'attending' | 'leave_requested'>('attending');
  const [leaveReason, setLeaveReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const officeMeta = SECRETARIAT_MAP[meeting.office];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Tafadhali jaza jina lako kamili.');
      return;
    }
    if (attendanceStatus === 'leave_requested' && !leaveReason.trim()) {
      alert('Tafadhali eleza sababu ya kuomba ruhusa ili viongozi waweze kuelewa.');
      return;
    }

    const rsvp: MeetingRSVP = {
      id: uid('rsvp'),
      meetingId: meeting.id,
      name: name.trim(),
      phone: phone.trim() || undefined,
      regNumber: regNumber.trim() || undefined,
      titleOrRole: titleOrRole.trim() || 'Mjumbe',
      status: attendanceStatus,
      reason: attendanceStatus === 'leave_requested' ? leaveReason.trim() : undefined,
      submittedAt: Date.now(),
    };

    onSubmitRSVP(rsvp);
    setSubmitted(true);
  };

  const statusLabel = attendanceStatus === 'attending' ? 'NILITHIBITISHA KUWEPO' : 'NILIOMBA RUHUSA';
  const organizerWhatsAppText = `*UDOSO - CNMS MAHUDHURIO / RUHUSA YA KIKAO*\n\nHabari Kiongozi, mimi ni *${name}* (${titleOrRole}).\nKuhusu kikao cha: *${meeting.title}*\nTarehe: ${fmtD(meeting.date)} (${meeting.startTime} - ${meeting.endTime})\n\nHali yangu: *${statusLabel}*${
    attendanceStatus === 'leave_requested' ? `\nSababu ya Ruhusa: ${leaveReason}` : ''
  }\n\nTaarifa hii imewasilishwa kupitia Mfumo wa Uongozi wa UDOSO-CNMS.`;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-6 flex flex-col items-center justify-center font-sans">
      <div className="w-full max-w-xl bg-white text-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-200 space-y-6 relative overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <img
              src={config.logo_udom || DEFAULT_LOGOS.udom}
              alt="UDOM"
              className="w-11 h-11 object-contain"
            />
            <img
              src={config.logo_udoso || DEFAULT_LOGOS.udoso}
              alt="UDOSO"
              className="w-11 h-11 object-contain"
            />
          </div>

          <div className="text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
              {officeMeta?.name || 'UDOSO CNMS'}
            </span>
            <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
              Taarifa ya Kikao & Uthibitisho / Ruhusa
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-inner ${
                attendanceStatus === 'attending'
                  ? 'bg-emerald-100 text-emerald-600'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              {attendanceStatus === 'attending' ? (
                <CheckCircle2 size={36} />
              ) : (
                <ShieldCheck size={36} />
              )}
            </div>

            <h3 className="text-xl font-black text-slate-900">
              {attendanceStatus === 'attending'
                ? 'Uthibitisho wa Kuwepo Umerekodiwa!'
                : 'Ombi lako la Ruhusa Limewasilishwa!'}
            </h3>

            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Asante <strong>{name}</strong>. Taarifa yako imeingia moja kwa moja
              kwenye mfumo wa uongozi wa kikao cha <strong>"{meeting.title}"</strong>.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-left max-w-sm mx-auto space-y-1">
              <p><strong>Mjumbe:</strong> {name} ({titleOrRole})</p>
              <p><strong>Hali:</strong> {attendanceStatus === 'attending' ? '🟢 Atakuwepo' : '🔴 Ameomba Ruhusa'}</p>
              {attendanceStatus === 'leave_requested' && (
                <p><strong>Sababu:</strong> {leaveReason}</p>
              )}
              <p><strong>Tarehe ya Kikao:</strong> {fmtD(meeting.date)}</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                  organizerWhatsAppText
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all"
              >
                <MessageCircle size={15} /> Tuma Ujumbe WhatsApp kwa Kiongozi
              </a>

              <button
                onClick={onExitRSVP}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs"
              >
                <ArrowLeft size={14} /> Fungua Mfumo Mkuu
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Meeting Brief */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/70 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-800">
                Taarifa za Kikao Rasmi:
              </span>
              <h2 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                {meeting.title}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-1">
                <span className="flex items-center gap-1 font-medium">
                  <Calendar size={13} className="text-blue-600" />
                  {fmtD(meeting.date)}
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <Clock size={13} className="text-amber-600" />
                  {meeting.startTime} - {meeting.endTime}
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <MapPin size={13} className="text-rose-600" />
                  {meeting.location}
                </span>
              </div>

              <div className="pt-2 border-t border-blue-200/50 grid grid-cols-2 gap-2 text-[11px] text-slate-700">
                <p><strong>Mwenyekiti:</strong> {meeting.chairperson}</p>
                <p><strong>Katibu:</strong> {meeting.secretary}</p>
              </div>

              {meeting.agenda && (
                <div className="pt-2 text-[11px] text-slate-700 space-y-1">
                  <strong className="block text-slate-900">Ajenda za Kikao:</strong>
                  {Array.isArray(meeting.agenda) ? (
                    <ol className="list-decimal list-inside space-y-0.5 text-slate-600 pl-1">
                      {meeting.agenda.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ol>
                  ) : (
                    <p className="text-slate-600 whitespace-pre-wrap">{meeting.agenda}</p>
                  )}
                </div>
              )}
            </div>

            {/* RSVP Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Jina Lako Kamili <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Mfano: Frank Charles Ndolani"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Cheo / Nafasi
                  </label>
                  <input
                    type="text"
                    placeholder="Mfano: Mjumbe / CR / Kiongozi"
                    value={titleOrRole}
                    onChange={(e) => setTitleOrRole(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Namba ya Simu
                  </label>
                  <input
                    type="tel"
                    placeholder="0712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                  />
                </div>
              </div>

              {/* Status Toggle: Attending vs Leave Requested */}
              <div className="space-y-1.5 pt-1">
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Ushiriki Wako Kwenye Kikao Hiki <span className="text-rose-500">*</span>:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAttendanceStatus('attending')}
                    className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      attendanceStatus === 'attending'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 size={16} /> Nitakuwepo
                  </button>

                  <button
                    type="button"
                    onClick={() => setAttendanceStatus('leave_requested')}
                    className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      attendanceStatus === 'leave_requested'
                        ? 'bg-amber-600 text-white border-amber-600 shadow-md ring-2 ring-amber-500/20'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <XCircle size={16} /> Naomba Ruhusa
                  </button>
                </div>
              </div>

              {/* If Leave Requested: specify reason */}
              {attendanceStatus === 'leave_requested' && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                  <label className="block text-xs font-bold uppercase text-amber-900">
                    Sababu ya Kuomba Ruhusa (Leave Reason) <span className="text-rose-600">*</span>:
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Eleza sababu ya kutokuwepo (mf. Dharura ya kimasomo/vipindi, ugonjwa, safari ya kikazi n.k.)..."
                    value={leaveReason}
                    onChange={(e) => setLeaveReason(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-amber-300 text-xs focus:ring-2 focus:ring-amber-500 outline-none bg-white font-medium"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send size={15} />
                Wasilisha Taarifa Yangu Kwenye Mfumo
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
