import React, { useState } from 'react';
import {
  Lock,
  User,
  Key,
  ShieldCheck,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { LeaderUser } from '../types';
import { SECRETARIAT_MAP, SECURITY_QUESTIONS_LIST, DEFAULT_LOGOS } from '../constants';
import { hashPassword } from '../utils';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  leaders: LeaderUser[];
  currentUserId: string;
  onLoginSuccess: (leaderId: string) => void;
  onUpdateLeader: (updatedLeader: LeaderUser) => void;
  logoUdom?: string | null;
  logoUdoso?: string | null;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  leaders,
  currentUserId,
  onLoginSuccess,
  onUpdateLeader,
  logoUdom,
  logoUdoso,
}) => {
  const [selectedLeaderId, setSelectedLeaderId] = useState<string>(
    currentUserId || leaders[2]?.id || leaders[0]?.id
  );
  const [mode, setMode] = useState<'login' | 'setup' | 'forgot'>('login');

  // Form states
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // 5 Security questions state for setup / reset
  const [qIndices, setQIndices] = useState<number[]>([0, 1, 2, 3, 4]);
  const [answers, setAnswers] = useState<string[]>(['', '', '', '', '']);

  if (!isOpen) return null;

  const currentSelectedLeader = leaders.find((l) => l.id === selectedLeaderId);

  const handleSelectLeader = (id: string) => {
    setSelectedLeaderId(id);
    setErrorMsg('');
    setSuccessMsg('');
    setPassword('');
    setAnswers(['', '', '', '', '']);
    const target = leaders.find((l) => l.id === id);
    if (target && !target.isSetup) {
      setMode('setup');
    } else {
      setMode('login');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!currentSelectedLeader) return;

    if (!currentSelectedLeader.isSetup || !currentSelectedLeader.passwordHash) {
      setMode('setup');
      return;
    }

    const hashed = await hashPassword(password);
    if (hashed === currentSelectedLeader.passwordHash) {
      onLoginSuccess(currentSelectedLeader.id);
      onClose();
    } else {
      setErrorMsg('Nenosiri si sahihi. Jaribu tena au bonyeza "Umesahau Nenosiri?" kutumia maswali ya usalama.');
    }
  };

  const handleSetupPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!currentSelectedLeader) return;

    if (password.length < 4) {
      setErrorMsg('Nenosiri lazima liwe na herufi zisizopungua 4.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Nenosiri na uthibitisho wa nenosiri havilingani.');
      return;
    }

    for (let i = 0; i < 5; i++) {
      if (!answers[i]?.trim()) {
        setErrorMsg(`Tafadhali jaza jibu la swali la ${i + 1} la usalama.`);
        return;
      }
    }

    const hashedPass = await hashPassword(password);
    const questionsPayload = [];

    for (let i = 0; i < 5; i++) {
      const qText = SECURITY_QUESTIONS_LIST[qIndices[i]] || SECURITY_QUESTIONS_LIST[i];
      const ansHash = await hashPassword(answers[i].trim().toLowerCase());
      questionsPayload.push({ question: qText, answerHash: ansHash });
    }

    const updated: LeaderUser = {
      ...currentSelectedLeader,
      passwordHash: hashedPass,
      isSetup: true,
      securityQuestions: questionsPayload,
    };

    onUpdateLeader(updated);
    setSuccessMsg('Nenosiri na maswali 5 ya usalama vimewekwa kikamilifu!');
    setTimeout(() => {
      onLoginSuccess(updated.id);
      onClose();
    }, 1000);
  };

  const handleResetViaQuestions = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!currentSelectedLeader) return;

    const savedQuestions = currentSelectedLeader.securityQuestions || [];
    if (savedQuestions.length === 0) {
      setErrorMsg('Kiongozi huyu hakuwahi kuweka maswali ya usalama. Tafadhali wasiliana na Katibu Mkuu Mtendaji akuwekee nenosiri jipya.');
      return;
    }

    // Check answers against saved questions
    let correctCount = 0;
    const requiredQuestionsCount = Math.min(savedQuestions.length, 5);

    for (let i = 0; i < requiredQuestionsCount; i++) {
      const userAnsHash = await hashPassword((answers[i] || '').trim().toLowerCase());
      if (userAnsHash === savedQuestions[i].answerHash) {
        correctCount++;
      }
    }

    if (correctCount === requiredQuestionsCount) {
      if (password.length < 4) {
        setErrorMsg('Tafadhali weka nenosiri jipya lenye herufi 4 au zaidi.');
        return;
      }
      const newHash = await hashPassword(password);
      const updated: LeaderUser = {
        ...currentSelectedLeader,
        passwordHash: newHash,
      };
      onUpdateLeader(updated);
      setSuccessMsg('Nenosiri jipya limethibitishwa! Unaingia sasa...');
      setTimeout(() => {
        onLoginSuccess(updated.id);
        onClose();
      }, 1000);
    } else {
      setErrorMsg(`Majibu ${correctCount}/${requiredQuestionsCount} pekee ndiyo yalikuwa sahihi. Maswali yote 5 lazima yajibiwe kwa usahihi.`);
    }
  };

  const handleInstantBypass = () => {
    if (currentSelectedLeader) {
      onLoginSuccess(currentSelectedLeader.id);
      onClose();
    }
  };

  const katibuMkuuPhone = '0774303194';
  const whatsappHelpUrl = `https://wa.me/255${katibuMkuuPhone.slice(1)}?text=${encodeURIComponent(
    `Habari Katibu Mkuu Mtendaji (Michael Fabian Jibulika), mimi ni ${
      currentSelectedLeader?.name || 'Kiongozi'
    } (${currentSelectedLeader?.title || 'CNMS'}). Nimeshindwa kureset nenosiri langu kwenye Mfumo wa Uongozi, naomba msaada wa kuniwekea upya nenosiri langu.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 space-y-6 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header with Logos */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <img
              src={logoUdom || DEFAULT_LOGOS.udom}
              alt="UDOM"
              className="w-10 h-10 object-contain"
            />
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                UDOSO - CNMS
              </h2>
              <p className="text-[11px] text-blue-700 font-bold uppercase">
                Uthibitishaji wa Kiongozi (Login & Security)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 font-bold text-sm px-2 py-1 rounded-lg"
          >
            ✕
          </button>
        </div>

        {/* Leader Selection */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
            Chagua Kiongozi Unayeingia Kama Yeye:
          </label>
          <select
            value={selectedLeaderId}
            onChange={(e) => handleSelectLeader(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {leaders.map((leader) => (
              <option key={leader.id} value={leader.id}>
                {leader.name} — {leader.title} ({SECRETARIAT_MAP[leader.office]?.short || 'CNMS'})
              </option>
            ))}
          </select>
        </div>

        {/* Selected Leader Summary */}
        {currentSelectedLeader && (
          <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200/60 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-700 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
              {currentSelectedLeader.avatar ? (
                <img
                  src={currentSelectedLeader.avatar}
                  alt={currentSelectedLeader.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                currentSelectedLeader.name
                  .split(' ')
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join('')
              )}
            </div>
            <div className="text-xs">
              <h4 className="font-extrabold text-slate-900">
                {currentSelectedLeader.name}
              </h4>
              <p className="text-slate-600">
                {currentSelectedLeader.title} • {SECRETARIAT_MAP[currentSelectedLeader.office]?.name}
              </p>
              <span className="text-[10px] text-blue-700 font-mono mt-0.5 block">
                Simu: {currentSelectedLeader.phones.join(', ')}
              </span>
            </div>
          </div>
        )}

        {/* Alerts */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle size={15} className="shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* MODE 1: Standard Login */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Nenosiri Lako (Password)
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Weka nenosiri lako..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 pr-10 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => {
                  setMode('forgot');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="text-blue-600 hover:underline font-bold"
              >
                Umesahau Nenosiri?
              </button>

              <button
                type="button"
                onClick={handleInstantBypass}
                className="text-slate-500 hover:text-slate-800 text-[11px]"
              >
                (Ingia Moja kwa Moja)
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Lock size={15} />
              Thibitisha na Ingia Kwenye Mfumo
            </button>
          </form>
        )}

        {/* MODE 2: First Time Setup (5 Security Questions) */}
        {mode === 'setup' && (
          <form onSubmit={handleSetupPassword} className="space-y-4">
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs space-y-1">
              <p className="font-bold flex items-center gap-1">
                <Sparkles size={14} className="text-amber-600" /> Usanidi wa Nenosiri & Maswali 5 ya Usalama
              </p>
              <p className="text-slate-600">
                Weka nenosiri lako na ujaze maswali 5 ya usalama ili kuhakikisha mfumo unakuamini kikamilifu.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Nenosiri Jipya
                </label>
                <input
                  type="password"
                  required
                  placeholder="Herufi 4 au zaidi"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Rudia Nenosiri
                </label>
                <input
                  type="password"
                  required
                  placeholder="Rudia nenosiri"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100 max-h-60 overflow-y-auto pr-1">
              <span className="block text-xs font-extrabold uppercase text-slate-800">
                Jaza Maswali 5 ya Usalama (Security Questions):
              </span>

              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">
                    Swali la {i + 1}:
                  </span>
                  <select
                    value={qIndices[i]}
                    onChange={(e) => {
                      const newArr = [...qIndices];
                      newArr[i] = parseInt(e.target.value, 10);
                      setQIndices(newArr);
                    }}
                    className="w-full p-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-800 bg-white"
                  >
                    {SECURITY_QUESTIONS_LIST.map((q, idx) => (
                      <option key={idx} value={idx}>
                        {q}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    placeholder={`Jibu lako la swali la ${i + 1}...`}
                    value={answers[i] || ''}
                    onChange={(e) => {
                      const newAns = [...answers];
                      newAns[i] = e.target.value;
                      setAnswers(newAns);
                    }}
                    className="w-full p-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none bg-white font-medium"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-xs text-slate-500 hover:text-slate-800"
              >
                Rudi Kwenye Kuingia
              </button>

              <button
                type="submit"
                className="py-2.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
              >
                Hifadhi Nenosiri & Maswali 5
              </button>
            </div>
          </form>
        )}

        {/* MODE 3: Forgot Password (5 Questions & Admin Help) */}
        {mode === 'forgot' && currentSelectedLeader && (
          <form onSubmit={handleResetViaQuestions} className="space-y-4">
            <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-blue-950 text-xs space-y-1">
              <p className="font-bold">Urejeshaji wa Nenosiri kwa Maswali 5 ya Usalama</p>
              <p className="text-slate-600">
                Jibu maswali yako yote 5 ya usalama ili kuweka nenosiri jipya. Kama umesahau majibu, wasiliana na Katibu Mkuu Mtendaji moja kwa moja hapo chini.
              </p>
            </div>

            {currentSelectedLeader.securityQuestions && currentSelectedLeader.securityQuestions.length > 0 ? (
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {currentSelectedLeader.securityQuestions.slice(0, 5).map((sq, i) => (
                  <div key={i} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <label className="block text-xs font-bold text-slate-800">
                      {i + 1}. {sq.question}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Andika jibu lako..."
                      value={answers[i] || ''}
                      onChange={(e) => {
                        const newAns = [...answers];
                        newAns[i] = e.target.value;
                        setAnswers(newAns);
                      }}
                      className="w-full p-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none bg-white font-medium"
                    />
                  </div>
                ))}

                <div className="pt-2">
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Weka Nenosiri Jipya:
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Weka nenosiri jipya (herufi 4+)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Rudi Nyuma
                  </button>

                  <button
                    type="submit"
                    className="py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                  >
                    Thibitisha Nenosiri Jipya
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-2 text-xs text-slate-500">
                Kiongozi huyu hakuweka maswali ya usalama. Tafadhali wasiliana na Katibu Mkuu Mtendaji akusaidie kurejesha.
              </div>
            )}

            {/* Admin Emergency Help Button (Direct WhatsApp to Katibu Mkuu Mtendaji) */}
            <div className="p-3.5 rounded-2xl bg-slate-900 text-white space-y-2 mt-3 text-xs">
              <span className="font-extrabold uppercase text-[10px] text-amber-400 block">
                Umeshindwa Kurejesha Nenosiri Lako?
              </span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Katibu Mkuu Mtendaji (Michael Fabian Jibulika) ana mamlaka ya kurejesha nenosiri lako ndani ya sekunde chache kwenye ofisi yake.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={whatsappHelpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-center flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageCircle size={14} /> Mtafute Katibu Mkuu WhatsApp
                </a>
                <a
                  href={`tel:${katibuMkuuPhone}`}
                  className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-center flex items-center justify-center gap-1 border border-slate-700"
                  title="Piga Simu"
                >
                  <Phone size={14} /> Piga
                </a>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
