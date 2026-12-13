import React, { useState } from 'react';
import {
  Users,
  Phone,
  MessageCircle,
  Building,
  Shield,
  Key,
  CheckCircle,
  UserCheck,
  Search,
  Camera,
  Edit3,
  Lock,
  Mail,
  ShieldAlert,
} from 'lucide-react';
import { LeaderUser, SecretariatId } from '../types';
import { SECRETARIAT_MAP } from '../constants';
import { optimizeImage } from '../utils';

interface LeadersDirectoryProps {
  currentUser: LeaderUser;
  leaders: LeaderUser[];
  onUpdateLeader: (leader: LeaderUser) => void;
  onSelectUserForLogin?: (leaderId: string) => void;
}

export const LeadersDirectory: React.FC<LeadersDirectoryProps> = ({
  currentUser,
  leaders,
  onUpdateLeader,
  onSelectUserForLogin,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOffice, setFilterOffice] = useState<string>('all');
  const [editingLeader, setEditingLeader] = useState<LeaderUser | null>(null);

  // Edit fields
  const [editPhone, setEditPhone] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const isAdmin = currentUser.role === 'admin' || currentUser.id === 'og3';

  const filteredLeaders = leaders
    .filter((l) => {
      const matchSearch =
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.phones.some((p) => p.includes(searchTerm));

      const matchOffice =
        filterOffice === 'all' || l.office === filterOffice;

      return matchSearch && matchOffice;
    })
    .sort((a, b) => a.rank - b.rank);

  const handleAvatarUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    leader: LeaderUser
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const optimized = await optimizeImage(file, 400);
      const updated: LeaderUser = {
        ...leader,
        avatar: optimized,
      };
      onUpdateLeader(updated);
      alert(`Picha ya wasifu ya ${leader.name} imehifadhiwa kikamilifu bila kupotea!`);
    } catch (err) {
      console.error(err);
      alert('Imeshindikana kupakia picha.');
    }
  };

  const handleOpenEdit = (leader: LeaderUser) => {
    setEditingLeader(leader);
    setEditPhone(leader.phones.join(', '));
    setEditEmail(leader.email || '');
    setNewPassword('');
  };

  const handleSaveLeaderEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLeader) return;

    const phonesArr = editPhone
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);

    let updated: LeaderUser = {
      ...editingLeader,
      phones: phonesArr.length > 0 ? phonesArr : editingLeader.phones,
      email: editEmail.trim(),
    };

    if (newPassword.trim()) {
      const { hashPassword } = await import('../utils');
      updated.passwordHash = await hashPassword(newPassword.trim());
      updated.isSetup = true;
    }

    onUpdateLeader(updated);
    alert(`Taarifa za ${editingLeader.name} zimehifadhiwa salama!`);
    setEditingLeader(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Users size={22} />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Orodha na Wasifu wa Viongozi 13 (UDOSO-CNMS)
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Kila kiongozi anaweza kupakia picha yake ya wasifu (Profile Photo)
            bila kupotea, na Katibu Mkuu Mtendaji (Admin) ana mamlaka kamili ya
            kusimamia akaunti zote.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 font-bold text-xs">
          <UserCheck size={16} className="text-emerald-600" />
          Viongozi 13 Wamesajiliwa
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <div className="relative w-full sm:w-80">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Tafuta kiongozi kwa jina, cheo au simu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none bg-white font-medium"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-bold text-slate-500 shrink-0">
            Chuja Ofisi:
          </span>
          <select
            value={filterOffice}
            onChange={(e) => setFilterOffice(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 bg-white outline-none"
          >
            <option value="all">Sekretarieti Zote</option>
            {Object.values(SECRETARIAT_MAP).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.short})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Leaders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLeaders.map((leader) => {
          const officeMeta = SECRETARIAT_MAP[leader.office];
          const isCurrentUser = leader.id === currentUser.id;
          const isLeaderAdmin = leader.role === 'admin' || leader.id === 'og3';

          return (
            <div
              key={leader.id}
              className={`bg-white rounded-2xl border p-6 shadow-sm flex flex-col justify-between gap-4 transition-all hover:shadow-md relative ${
                isCurrentUser
                  ? 'border-blue-500 ring-2 ring-blue-500/20'
                  : 'border-slate-200'
              }`}
            >
              <div className="space-y-4">
                {/* Header with office tag & rank */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {officeMeta?.name || 'OFISI YA GAVANA'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isLeaderAdmin && (
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200">
                        Admin Mkuu
                      </span>
                    )}
                    <span className="text-xs font-mono font-bold text-slate-400">
                      #{leader.rank}
                    </span>
                  </div>
                </div>

                {/* Avatar with Camera Uploader and Name */}
                <div className="flex items-center gap-3.5">
                  <div className="relative group shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-700 to-indigo-600 text-white font-bold text-base flex items-center justify-center shadow-md overflow-hidden border-2 border-white ring-1 ring-slate-200">
                      {leader.avatar ? (
                        <img
                          src={leader.avatar}
                          alt={leader.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        leader.name
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')
                      )}
                    </div>

                    {/* Camera icon to upload photo: each leader can upload their own photo, and admin can assist all */}
                    {(isCurrentUser || isAdmin) && (
                      <label
                        className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer transition-transform hover:scale-110"
                        title={isCurrentUser ? "Weka / Badilisha Picha Yako ya Wasifu" : `Msaidie ${leader.name} kuweka picha`}
                      >
                        <Camera size={12} />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleAvatarUpload(e, leader)}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-sm leading-snug">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-blue-700 font-semibold mt-0.5">
                      {leader.title}
                    </p>
                    {leader.email && (
                      <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                        <Mail size={11} /> {leader.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Contact phone numbers */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                  {leader.phones.map((phone, pIdx) => (
                    <div
                      key={pIdx}
                      className="flex items-center justify-between text-slate-600"
                    >
                      <span className="flex items-center gap-1.5 font-mono">
                        <Phone size={13} className="text-slate-400" /> {phone}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${phone}`}
                          className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[10px]"
                        >
                          Piga
                        </a>
                        <a
                          href={`https://wa.me/255${phone.replace(
                            /^0/,
                            ''
                          )}?text=${encodeURIComponent(
                            `Habari za uongozi ${leader.name}, nimepata mawasiliano yako kupitia Mfumo wa Uongozi wa UDOSO-CNMS.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2 py-0.5 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-[10px] flex items-center gap-1"
                        >
                          <MessageCircle size={10} /> WhatsApp
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Controls: Switch Context / Edit / Reset */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  {(isAdmin || isCurrentUser) && (
                    <button
                      onClick={() => handleOpenEdit(leader)}
                      className="p-1 text-slate-500 hover:text-blue-600 text-[11px] flex items-center gap-1 font-semibold"
                      title="Hariri Taarifa / Nenosiri"
                    >
                      <Edit3 size={13} /> Hariri
                    </button>
                  )}
                </div>

                {isCurrentUser ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700">
                    <CheckCircle size={14} /> Akaunti Yako
                  </span>
                ) : (
                  onSelectUserForLogin && (
                    <button
                      onClick={() => onSelectUserForLogin(leader.id)}
                      className="text-[11px] font-bold text-slate-600 hover:text-blue-600 transition-colors"
                    >
                      Ingia Kama Huyu →
                    </button>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Leader Modal (Admin / Self) */}
      {editingLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Hariri Wasifu: {editingLeader.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {editingLeader.title} • {SECRETARIAT_MAP[editingLeader.office]?.name}
                </p>
              </div>
              <button
                onClick={() => setEditingLeader(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveLeaderEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Namba za Simu (Tenganisha kwa koma)
                </label>
                <input
                  type="text"
                  required
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Barua Pepe (Email)
                </label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="pt-2 border-t">
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Weka Nenosiri Jipya (Acha wazi kama hubadilishi)
                </label>
                <input
                  type="password"
                  placeholder="Weka nenosiri jipya..."
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setEditingLeader(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  Hifadhi Mabadiliko
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
