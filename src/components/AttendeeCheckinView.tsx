import React, { useState } from 'react';
import {
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  PenTool,
  ArrowLeft,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { MeetingAttendanceSession, MeetingAttendee, SystemConfig } from '../types';
import { fmtD, uid } from '../utils';
import { SignaturePad } from './SignaturePad';
import { DEFAULT_LOGOS, SECRETARIAT_MAP } from '../constants';

interface AttendeeCheckinViewProps {
  meeting: MeetingAttendanceSession;
  config: SystemConfig;
  onSubmitAttendance: (attendee: MeetingAttendee) => void;
  onExitCheckin: () => void;
}

export const AttendeeCheckinView: React.FC<AttendeeCheckinViewProps> = ({
  meeting,
  config,
  onSubmitAttendance,
  onExitCheckin,
}) => {
  const [name, setName] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [titleOrRole, setTitleOrRole] = useState('Mjumbe');
  const [signatureData, setSignatureData] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Tafadhali jaza jina lako kamili.');
      return;
    }
    if (!signatureData) {
      alert('Tafadhali saini saini yako kwenye kisanduku hapo chini kabla ya kuwasilisha.');
      return;
    }

    const attendee: MeetingAttendee = {
      id: uid('att'),
      name: name.trim(),
      regNumber: regNumber.trim() || undefined,
      phone: phone.trim() || undefined,
      titleOrRole: titleOrRole.trim() || 'Mjumbe',
      signatureDataUrl: signatureData,
      signedAt: Date.now(),
      signedMethod: 'digital',
    };

    onSubmitAttendance(attendee);
    setSubmitted(true);
  };

  const officeMeta = SECRETARIAT_MAP[meeting.office];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-6 flex flex-col items-center justify-center font-sans">
      <div className="w-full max-w-xl bg-white text-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-200 space-y-6 relative overflow-hidden">
        {/* Top header with logos */}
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
              Fomu ya Mahudhurio ya Kikao
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={36} />
            </div>

            <h3 className="text-xl font-black text-slate-900">
              Mahudhurio Yako Yamesajiliwa Kikamilifu!
            </h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Asante <strong>{name}</strong>, taarifa zako na sahihi yako zimeingizwa moja kwa moja kwenye orodha rasmi ya mahudhurio ya kikao cha <strong>"{meeting.title}"</strong>.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-left max-w-sm mx-auto space-y-1">
              <p><strong>Mhudhuriaji:</strong> {name}</p>
              <p><strong>Nafasi:</strong> {titleOrRole}</p>
              {regNumber && <p><strong>Reg No:</strong> {regNumber}</p>}
              <p><strong>Tarehe:</strong> {fmtD(meeting.date)}</p>
            </div>

            <div className="pt-4">
              <button
                onClick={onExitCheckin}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all"
              >
                <ArrowLeft size={14} /> Fungua Mfumo Mkuu
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Meeting Details Banner */}
            <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200/60 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-800">
                Taarifa za Kikao:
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
            </div>

            {/* Attendance Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Jina Lako Kamili <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Mfano: Agness Frank Mwakalinga"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Cheo / Nafasi
                  </label>
                  <input
                    type="text"
                    placeholder="Mfano: Mjumbe / CR / Kiongozi"
                    value={titleOrRole}
                    onChange={(e) => setTitleOrRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Namba ya Simu
                  </label>
                  <input
                    type="tel"
                    placeholder="Mfano: 0712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Namba ya Usajili (Reg No - Si lazima)
                </label>
                <input
                  type="text"
                  placeholder="Mfano: T/UDOM/2024/01234"
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                />
              </div>

              {/* Digital Signature Pad */}
              <div className="space-y-1.5 pt-1">
                <span className="block text-xs font-bold uppercase text-slate-700">
                  Weka Sahihi Yako Hapa (Kwa Kidole Kwenye Kioo) <span className="text-rose-500">*</span>:
                </span>
                <SignaturePad
                  title="Saini Kidijitali (Touch / Stylus)"
                  onSave={(dataUrl) => {
                    setSignatureData(dataUrl);
                  }}
                />
                {signatureData && (
                  <p className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 size={13} /> Sahihi yako imenaswa kikamilifu!
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={16} />
                  Wasilisha Mahudhurio Yangu Sasa
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 text-center text-[10px] text-slate-400">
          UDOSO - CNMS Mfumo Rasmi wa Mahudhurio • Hifadhi ya Moja kwa Moja
        </div>
      </div>
    </div>
  );
};
