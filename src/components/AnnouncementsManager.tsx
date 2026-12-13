import React, { useState } from 'react';
import {
  Bell,
  Plus,
  Share2,
  Lock,
  Unlock,
  CheckCircle2,
  MessageSquare,
  Clock,
  ExternalLink,
  ShieldAlert,
  Users,
  Trash2,
  Check,
} from 'lucide-react';
import {
  AnnouncementPost,
  LeaderUser,
  PostLock,
  PostShare,
  SystemConfig,
  WhatsAppGroup,
} from '../types';
import { fmtDT, uid } from '../utils';
import { SECRETARIAT_MAP } from '../constants';

interface AnnouncementsManagerProps {
  currentUser: LeaderUser;
  announcements: AnnouncementPost[];
  shares: PostShare[];
  locks: PostLock[];
  config: SystemConfig;
  allLeaders: LeaderUser[];
  onSaveAnnouncement: (post: AnnouncementPost) => void;
  onDeleteAnnouncement?: (postId: string) => void;
  onLockGroup: (lock: PostLock) => void;
  onUnlockGroup: (lockId: string) => void;
  onRecordShare: (share: PostShare) => void;
}

export const AnnouncementsManager: React.FC<AnnouncementsManagerProps> = ({
  currentUser,
  announcements,
  shares,
  locks,
  config,
  allLeaders,
  onSaveAnnouncement,
  onDeleteAnnouncement,
  onLockGroup,
  onUnlockGroup,
  onRecordShare,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [targetAudience, setTargetAudience] = useState<'all' | 'office'>('all');
  const [needShare, setNeedShare] = useState(true);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([
    'y1',
    'y2',
    'y3',
  ]);

  // Multi-leader author selection state
  const [selectedAuthorIds, setSelectedAuthorIds] = useState<string[]>([
    currentUser.id,
  ]);

  const sortedAnnouncements = [...announcements].sort((a, b) => b.at - a.at);

  const toggleAuthor = (leaderId: string) => {
    if (selectedAuthorIds.includes(leaderId)) {
      if (selectedAuthorIds.length === 1) {
        alert('Tangazo lazima liwe na angalau kiongozi mmoja anayetoa.');
        return;
      }
      setSelectedAuthorIds(selectedAuthorIds.filter((id) => id !== leaderId));
    } else {
      setSelectedAuthorIds([...selectedAuthorIds, leaderId]);
    }
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      alert('Tafadhali jaza kichwa na maelezo ya tangazo.');
      return;
    }

    const authorsList = allLeaders
      .filter((l) => selectedAuthorIds.includes(l.id))
      .map((l) => ({
        id: l.id,
        name: l.name,
        title: l.title,
        office: l.office,
      }));

    const primaryAuthor = authorsList[0] || {
      id: currentUser.id,
      name: currentUser.name,
      title: currentUser.title,
      office: currentUser.office,
    };

    const post: AnnouncementPost = {
      id: uid('ann'),
      title: title.trim(),
      body: body.trim(),
      files: [],
      audience: { type: targetAudience },
      office: primaryAuthor.office,
      by: primaryAuthor.id,
      byName: primaryAuthor.name,
      authors: authorsList,
      at: Date.now(),
      needShare,
      groups: selectedGroups,
    };

    onSaveAnnouncement(post);
    setShowAddModal(false);
    setTitle('');
    setBody('');
    setSelectedAuthorIds([currentUser.id]);
  };

  const handleLockAndShare = (post: AnnouncementPost, group: WhatsAppGroup) => {
    const lockKey = `${post.id}_${group.id}`;
    const existingLock = locks.find((l) => l.id === lockKey);

    // If locked by someone else in the last 15 minutes
    if (
      existingLock &&
      existingLock.by !== currentUser.id &&
      Date.now() - existingLock.at < 15 * 60 * 1000
    ) {
      alert(
        `Kundi hili la ${group.name} limeshikiliwa tayari na ${existingLock.byName} kuzuia kurudia tangazo! Tafadhali subiri au wasiliana naye.`
      );
      return;
    }

    // Set lock
    const lock: PostLock = {
      id: lockKey,
      post: post.id,
      group: group.id,
      by: currentUser.id,
      byName: currentUser.name,
      at: Date.now(),
    };
    onLockGroup(lock);

    // Prepare authors signoff text
    let authorsText = '';
    if (post.authors && post.authors.length > 0) {
      authorsText = post.authors
        .map(
          (a) =>
            `• ${a.name} (${a.title} - ${SECRETARIAT_MAP[a.office]?.short || 'CNMS'})`
        )
        .join('\n');
    } else {
      authorsText = `• ${post.byName} (${SECRETARIAT_MAP[post.office]?.name || 'Uongozi'})`;
    }

    const shareText = `*UDOSO - CNMS TUKIO / TANGAZO RASMI*\n\n*${post.title.toUpperCase()}*\n\n${post.body}\n\n*Limetolewa na:*\n${authorsText}\n\nUDOSO CNMS 2026/2027`;
    const whatsappUrl = group.link
      ? group.link
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Prompt to record share
    setTimeout(() => {
      if (
        confirm(
          `Je, umefanikiwa kutuma tangazo hili katika kundi la "${group.name}"? Bonyeza OK kurekodi kama limetumwa.`
        )
      ) {
        const share: PostShare = {
          id: `${post.id}_${group.id}`,
          post: post.id,
          group: group.id,
          by: currentUser.id,
          byName: currentUser.name,
          sentAt: Date.now(),
          at: Date.now(),
          via: 'mfumo',
        };
        onRecordShare(share);
        onUnlockGroup(lockKey);
      }
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <Bell size={22} />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Ubao wa Matangazo Rasmi na WhatsApp Anti-Duplicate
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Toa matangazo yanayoweza kuhusisha kiongozi mmoja au viongozi
            wengi kwa pamoja (Multi-Signatories), na kudhibiti utumaji makundini
            bila kurudia (Zero-Duplicate).
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedAuthorIds([currentUser.id]);
            setShowAddModal(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all shrink-0"
        >
          <Plus size={16} /> Toa Tangazo Jipya
        </button>
      </div>

      {/* Announcements Feed */}
      <div className="space-y-4">
        {sortedAnnouncements.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400 italic">
            Hakuna matangazo yoyote kwa sasa. Bonyeza "Toa Tangazo Jipya" kuanza.
          </div>
        ) : (
          sortedAnnouncements.map((post) => {
            const officeMeta = SECRETARIAT_MAP[post.office];
            const hasMultipleAuthors = post.authors && post.authors.length > 1;

            return (
              <div
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 hover:border-slate-300 transition-all"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/50">
                        {officeMeta?.name || 'OFISI YA GAVANA'}
                      </span>
                      {hasMultipleAuthors && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200/50 flex items-center gap-1">
                          <Users size={11} /> {post.authors?.length} Viongozi
                        </span>
                      )}
                      <span className="text-xs text-slate-400">
                        {fmtDT(post.at)}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mt-2">
                      {post.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    {onDeleteAnnouncement && (
                      <button
                        onClick={() => {
                          if (confirm('Una uhakika unataka kufuta tangazo hili?')) {
                            onDeleteAnnouncement(post.id);
                          }
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Futa tangazo"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Body */}
                <p className="text-slate-800 text-sm whitespace-pre-wrap leading-relaxed">
                  {post.body}
                </p>

                {/* Signatories / Authors Box (Multi-leader support) */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5 flex items-center gap-1">
                    <Users size={12} className="text-blue-600" />
                    Limetolewa Rasmi Na:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {post.authors && post.authors.length > 0 ? (
                      post.authors.map((author) => (
                        <div
                          key={author.id}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 shadow-xs"
                        >
                          <div className="w-5 h-5 rounded-full bg-blue-700 text-white font-bold text-[9px] flex items-center justify-center">
                            {author.name[0]}
                          </div>
                          <div>
                            <span className="font-bold text-slate-800">
                              {author.name}
                            </span>
                            <span className="text-[10px] text-slate-500 ml-1">
                              ({author.title})
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <span className="font-bold text-slate-800">
                        {post.byName} ({SECRETARIAT_MAP[post.office]?.name})
                      </span>
                    )}
                  </div>
                </div>

                {/* WhatsApp Groups Distribution Tracker */}
                {post.needShare && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                        <Share2 size={14} className="text-emerald-600" />
                        Ufuatiliaji wa Utumaji Makundi ya WhatsApp:
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {config.groups.map((group) => {
                        const shareKey = `${post.id}_${group.id}`;
                        const shareInfo = shares.find((s) => s.id === shareKey);
                        const lockKey = `${post.id}_${group.id}`;
                        const lockInfo = locks.find(
                          (l) =>
                            l.id === lockKey &&
                            Date.now() - l.at < 15 * 60 * 1000
                        );

                        return (
                          <div
                            key={group.id}
                            className={`p-3 rounded-xl border flex flex-col justify-between gap-2 transition-all ${
                              shareInfo
                                ? 'bg-emerald-50/70 border-emerald-200'
                                : lockInfo
                                ? 'bg-amber-50/70 border-amber-200'
                                : 'bg-white border-slate-200'
                            }`}
                          >
                            <div>
                              <span className="font-bold text-xs text-slate-800 block">
                                {group.name}
                              </span>

                              {shareInfo ? (
                                <p className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
                                  <CheckCircle2 size={12} /> Limetumwa na{' '}
                                  {shareInfo.byName.split(' ')[0]}
                                </p>
                              ) : lockInfo ? (
                                <p className="text-[11px] text-amber-700 font-semibold mt-1 flex items-center gap-1">
                                  <Lock size={12} /> Anayetuma:{' '}
                                  {lockInfo.byName.split(' ')[0]}
                                </p>
                              ) : (
                                <p className="text-[11px] text-slate-400 mt-1">
                                  Bado halijatumwa
                                </p>
                              )}
                            </div>

                            {!shareInfo && (
                              <button
                                onClick={() => handleLockAndShare(post, group)}
                                className="w-full mt-1 py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] flex items-center justify-center gap-1 shadow-sm transition-all"
                              >
                                <Share2 size={12} /> Tuma WhatsApp
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Create Announcement with Multi-Leader Author Picker */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Toa Tangazo Jipya
                </h3>
                <p className="text-xs text-slate-500">
                  Unaweza kuchagua kiongozi mmoja au viongozi wengi wanaotoa tangazo hili
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                Funga
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Kichwa cha Tangazo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Mfano: Taarifa ya Pamoja ya Ushiriki wa Michezo na Michango ya CNMS"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                />
              </div>

              {/* Multi-Leader Authors Selection */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5 flex items-center justify-between">
                  <span>Chagua Viongozi Wanaotoa Tangazo Hili ({selectedAuthorIds.length} wamechaguliwa):</span>
                  <span className="text-[11px] text-blue-600 font-semibold lowercase">
                    (Unaweza kuchagua zaidi ya mmoja)
                  </span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-200">
                  {allLeaders
                    .filter((l) => {
                      const isAdmin = currentUser.role === 'admin' || currentUser.id === 'og3';
                      if (isAdmin) return true;
                      // Ordinary leaders can only issue announcements with colleagues from their secretariat or Ofisi ya Gavana
                      return l.office === currentUser.office || l.office === 'og';
                    })
                    .map((leader) => {
                      const isChecked = selectedAuthorIds.includes(leader.id);
                    return (
                      <button
                        type="button"
                        key={leader.id}
                        onClick={() => toggleAuthor(leader.id)}
                        className={`p-2 rounded-lg border text-left flex items-center justify-between text-xs transition-all ${
                          isChecked
                            ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <p className="font-bold leading-tight">{leader.name}</p>
                          <p
                            className={`text-[10px] ${
                              isChecked ? 'text-blue-100' : 'text-slate-500'
                            }`}
                          >
                            {leader.title} ({SECRETARIAT_MAP[leader.office]?.short || 'CNMS'})
                          </p>
                        </div>
                        {isChecked && <Check size={14} className="shrink-0 ml-1" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Maudhui Kamili ya Tangazo
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Andika maelezo ya kina ya tangazo hapa..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium leading-relaxed"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="chkNeedShare"
                  checked={needShare}
                  onChange={(e) => setNeedShare(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <label
                  htmlFor="chkNeedShare"
                  className="text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Lihitaji utumaji kwenye makundi rasmi ya WhatsApp (Year 1, 2, 3)
                </label>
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
                  Chapisha Tangazo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
