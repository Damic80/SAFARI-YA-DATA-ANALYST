import React, { useState } from 'react';
import {
  Shield,
  Upload,
  CheckCircle,
  FileText,
  Users,
  Building,
  Key,
  Check,
  Trash2,
  Lock,
  Sparkles,
} from 'lucide-react';
import { LeaderUser, SecretariatMeta, SecretariatId } from '../types';
import { SECRETARIAT_MAP } from '../constants';
import { optimizeImage, hashPassword } from '../utils';
import { SignaturePad } from './SignaturePad';

interface AdminStampsAndSignaturesProps {
  currentUser: LeaderUser;
  leaders: LeaderUser[];
  offices: SecretariatMeta[];
  onUpdateLeader: (leader: LeaderUser) => void;
  onUpdateOffice: (office: SecretariatMeta) => void;
}

export const AdminStampsAndSignatures: React.FC<AdminStampsAndSignaturesProps> = ({
  currentUser,
  leaders,
  offices,
  onUpdateLeader,
  onUpdateOffice,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'stamps' | 'signatures' | 'passwords'>('stamps');
  const [selectedLeaderForDrawing, setSelectedLeaderForDrawing] = useState<LeaderUser | null>(null);
  const [selectedLeaderForPassword, setSelectedLeaderForPassword] = useState<LeaderUser | null>(null);
  const [tempPassword, setTempPassword] = useState('123456');

  const isAdmin = currentUser.role === 'admin' || currentUser.id === 'og3';

  if (!isAdmin) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-3xl p-8 text-center space-y-3">
        <Shield size={36} className="text-rose-600 mx-auto" />
        <h3 className="text-lg font-bold text-rose-900">Ukurasa Huu ni wa Katibu Mkuu Mtendaji Tu (Admin Only)</h3>
        <p className="text-xs text-rose-700 max-w-md mx-auto">
          Mihuri na sahihi rasmi za serikali husimamiwa na kubadilishwa na Ofisi ya Katibu Mkuu Mtendaji (Michael Fabian Jibulika) pekee kwa usalama wa serikali ya wanafunzi.
        </p>
      </div>
    );
  }

  // Upload Stamp for a Secretariat
  const handleUploadStamp = async (
    e: React.ChangeEvent<HTMLInputElement>,
    officeId: SecretariatId
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Optimize and remove white background so stamp looks like real ink
      const stampDataUrl = await optimizeImage(file, 500, true);
      const office = offices.find((o) => o.id === officeId) || SECRETARIAT_MAP[officeId];
      if (office) {
        onUpdateOffice({
          ...office,
          stamp: stampDataUrl,
        });
        alert(`Mhuri wa ${office.name} umepandishwa kikamilifu!`);
      }
    } catch (err) {
      console.error(err);
      alert('Imeshindikana kupakia faili la mhuri.');
    }
  };

  // Upload Signature for a Leader
  const handleUploadSignature = async (
    e: React.ChangeEvent<HTMLInputElement>,
    leader: LeaderUser
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Optimize and remove white background so signature is clean cursive ink
      const sigDataUrl = await optimizeImage(file, 500, true);
      onUpdateLeader({
        ...leader,
        sig: sigDataUrl,
      });
      alert(`Sahihi rasmi ya ${leader.name} imehifadhiwa kikamilifu!`);
    } catch (err) {
      console.error(err);
      alert('Imeshindikana kupakia sahihi.');
    }
  };

  const handleSaveDrawnSignature = (dataUrl: string) => {
    if (!selectedLeaderForDrawing) return;
    onUpdateLeader({
      ...selectedLeaderForDrawing,
      sig: dataUrl,
    });
    alert(`Sahihi ya ${selectedLeaderForDrawing.name} imehifadhiwa!`);
    setSelectedLeaderForDrawing(null);
  };

  const handleAdminResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLeaderForPassword) return;

    const hashed = await hashPassword(tempPassword.trim());
    onUpdateLeader({
      ...selectedLeaderForPassword,
      passwordHash: hashed,
      isSetup: true,
    });

    alert(`Nenosiri la ${selectedLeaderForPassword.name} limewekwa kuwa: "${tempPassword}"`);
    setSelectedLeaderForPassword(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-400/30">
            <Shield size={14} /> Ofisi ya Katibu Mkuu Mtendaji (Admin Panel)
          </div>
          <h2 className="text-xl sm:text-2xl font-black">
            Usimamizi wa Mihuri, Sahihi Rasmi & Manenosiri
          </h2>
          <p className="text-blue-100/80 text-xs max-w-2xl leading-relaxed">
            Wewe pekee ndiye unayeweza kupakia na kusimamia mihuri ya ofisi zote
            8 na sahihi za viongozi 13 ili kuzuia matumizi yasiyo na idhini.
          </p>
        </div>

        {/* Sub-tab navigation */}
        <div className="flex bg-white/10 p-1.5 rounded-2xl border border-white/10 shrink-0">
          <button
            onClick={() => setActiveSubTab('stamps')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'stamps'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Mihuri ya Ofisi (8)
          </button>
          <button
            onClick={() => setActiveSubTab('signatures')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'signatures'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Sahihi za Viongozi (13)
          </button>
          <button
            onClick={() => setActiveSubTab('passwords')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'passwords'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Manenosiri (Reset)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: Stamps of all 8 Secretariats */}
      {activeSubTab === 'stamps' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm">
              Mihuri Rasmi ya Sekretarieti Zote 8 (Official Stamps)
            </h3>
            <span className="text-xs text-slate-500">
              Mihuri hii inaingia kwenye matangazo na ripoti inapoidhinishwa
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {offices.map((office) => (
              <div
                key={office.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-700">
                    {office.short}
                  </span>
                  <h4 className="font-bold text-slate-900 text-xs mt-2 line-clamp-2">
                    {office.name}
                  </h4>
                </div>

                {/* Stamp Preview Box */}
                <div className="w-28 h-28 mx-auto rounded-full border-2 border-dashed border-red-700/80 p-1 flex items-center justify-center bg-red-50/20 shadow-xs relative">
                  {office.stamp ? (
                    <img
                      src={office.stamp}
                      alt={office.name}
                      className="w-full h-full object-contain transform -rotate-6"
                    />
                  ) : (
                    <div className="text-center p-2 text-red-800">
                      <p className="text-[8px] font-black uppercase">UDOSO-CNMS</p>
                      <p className="text-[7px] font-bold">★ LAKIRI ★</p>
                      <p className="text-[6px]">{office.short}</p>
                    </div>
                  )}
                </div>

                <label className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-all">
                  <Upload size={13} className="text-blue-600" />
                  Pakia Mhuri (PNG)
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUploadStamp(e, office.id)}
                    className="hidden"
                  />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Signatures of all 13 Leaders */}
      {activeSubTab === 'signatures' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm">
              Sahihi Rasmi za Viongozi 13 (Official Signatures)
            </h3>
            <span className="text-xs text-slate-500">
              Sahihi huwekwa kwenye nyaraka zikichaguliwa
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leaders.map((leader) => (
              <div
                key={leader.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">
                      {leader.name}
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      {leader.title} ({SECRETARIAT_MAP[leader.office]?.short})
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    #{leader.rank}
                  </span>
                </div>

                {/* Signature Preview Box */}
                <div className="h-16 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center p-2 overflow-hidden">
                  {leader.sig ? (
                    <img
                      src={leader.sig}
                      alt={leader.name}
                      className="max-h-full max-w-full object-contain filter drop-shadow-xs"
                    />
                  ) : (
                    <span className="font-serif italic text-blue-900 text-base">
                      {leader.name.split(' ').map((n) => n[0]).join('. ')}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <label className="py-2 px-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-[11px] flex items-center justify-center gap-1 cursor-pointer">
                    <Upload size={12} className="text-blue-600" /> Pakia PNG
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadSignature(e, leader)}
                      className="hidden"
                    />
                  </label>

                  <button
                    onClick={() => setSelectedLeaderForDrawing(leader)}
                    className="py-2 px-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] flex items-center justify-center gap-1"
                  >
                    Chora Sahihi
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Admin Password Reset */}
      {activeSubTab === 'passwords' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Kuweka Upya Nenosiri la Kiongozi Yeyote (Admin Password Override)
              </h3>
              <p className="text-xs text-slate-500">
                Kama kiongozi amesahau nenosiri lake na akashindwa maswali ya usalama, unaweza kumuwekea nenosiri jipya hapa moja kwa moja.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {leaders.map((leader) => (
              <div
                key={leader.id}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">
                    {leader.name}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {leader.title} • Simu: {leader.phones[0]}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSelectedLeaderForPassword(leader);
                    setTempPassword('123456');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-bold text-xs flex items-center gap-1.5 transition-all"
                >
                  <Key size={13} /> Weka Nenosiri Jipya
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Draw Signature for Leader */}
      {selectedLeaderForDrawing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 border border-slate-200 space-y-4 my-8">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="font-bold text-slate-900 text-sm">
                Chora Sahihi Rasmi: {selectedLeaderForDrawing.name}
              </h3>
              <button
                onClick={() => setSelectedLeaderForDrawing(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <SignaturePad
              title="Saini Kidijitali Hapa"
              onSave={handleSaveDrawnSignature}
            />

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedLeaderForDrawing(null)}
                className="px-4 py-2 rounded-xl border text-xs font-semibold text-slate-600"
              >
                Ghairi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Reset Password */}
      {selectedLeaderForPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 sm:p-8 border border-slate-200 space-y-4 my-8">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="font-bold text-slate-900 text-sm">
                Weka Nenosiri Jipya: {selectedLeaderForPassword.name}
              </h3>
              <button
                onClick={() => setSelectedLeaderForPassword(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAdminResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Nenosiri Jipya la Muda
                </label>
                <input
                  type="text"
                  required
                  value={tempPassword}
                  onChange={(e) => setTempPassword(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-sm font-mono font-bold"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedLeaderForPassword(null)}
                  className="px-4 py-2 rounded-xl border text-xs font-semibold text-slate-600"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  Hifadhi Nenosiri
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
