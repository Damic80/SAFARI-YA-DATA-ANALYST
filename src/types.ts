// Types for UDOSO-CNMS Leadership Management System

export type SecretariatId =
  | 'og'
  | 'elimu'
  | 'fedha'
  | 'afya'
  | 'ulinzi'
  | 'makazi'
  | 'michezo'
  | 'katiba';

export interface SecretariatMeta {
  id: SecretariatId;
  name: string;
  short: string;
  hue: number;
  stamp?: string | null;
  barcode?: string | null;
}

export interface LeaderUser {
  id: string;
  name: string;
  title: string;
  office: SecretariatId;
  phones: string[];
  rank: number;
  role: 'admin' | 'leader';
  partner?: string;
  avatar?: string;
  sig?: string | null;
  email?: string;
  username: string;
  passwordHash?: string | null;
  isSetup: boolean;
  securityQuestions?: { question: string; answerHash: string }[];
}

export interface SecurityQuestion {
  id: string;
  text: string;
}

export interface ReportEntry {
  id: string;
  office: SecretariatId;
  date: string; // YYYY-MM-DD
  dateEnd?: string; // Optional end date for range
  tukio: string;
  utekelezaji: string;
  hatua: string;
  by: string;
  byName: string;
  at: number;
}

export interface NoDayEntry {
  id: string; // `${office}_${date}`
  office: SecretariatId;
  date: string;
  by: string;
  byName: string;
  at: number;
}

export interface ReportSubmission {
  id: string; // `${month}_${office}`
  month: string; // YYYY-MM
  office: SecretariatId;
  status: 'submitted' | 'returned';
  at: number;
  returnedAt?: number;
  by: string;
  byName: string;
  rows: {
    date: string;
    tukio: string;
    utekelezaji: string;
    hatua: string;
  }[];
  prepared: { name: string; title: string }[];
}

export interface AnnouncementPost {
  id: string;
  title: string;
  body: string;
  files: { id: string; name: string; type: string; url?: string }[];
  audience: {
    type: 'all' | 'office' | 'person';
    ids?: string[];
  };
  office: SecretariatId;
  by: string;
  byName: string;
  at: number;
  needShare: boolean;
  groups?: string[]; // e.g. ['y1', 'y2', 'y3']
  authors?: { id: string; name: string; title: string; office: SecretariatId }[];
}

export interface PostAck {
  id: string; // `${postId}_${leaderId}`
  post: string;
  leader: string;
  name: string;
  status: 'seen' | 'done';
  at: number;
}

export interface PostShare {
  id: string; // `${postId}_${groupId}`
  post: string;
  group: string;
  by: string;
  byName: string;
  sentAt: number;
  at: number;
  via: 'mfumo' | 'nje';
  recordedBy?: string;
  recordedByName?: string;
  note?: string;
}

export interface PostLock {
  id: string; // `${postId}_${groupId}`
  post: string;
  group: string;
  by: string;
  byName: string;
  at: number;
}

export interface WhatsAppGroup {
  id: string;
  name: string;
  link: string;
}

export interface MeetingAttendanceSession {
  id: string;
  title: string; // Jina la kikao / Ajenda kuu
  office: SecretariatId;
  location: string; // Mahali kilipofanyika (mf. Chumba 12, Utawala CNMS)
  date: string; // Tarehe (YYYY-MM-DD)
  startTime: string; // Saa ya kuanza (HH:mm)
  endTime: string; // Saa ya kumaliza (HH:mm)
  agenda?: string[] | string; // Ajenda za kikao (orodha ya ajenda au maelezo)
  chairperson: string; // Mwenyekiti wa kikao
  secretary: string; // Katibu wa kikao
  createdById: string;
  createdByName: string;
  createdAt: number;
  status: 'active' | 'closed';
  allowManualEntry: boolean; // Kama wajumbe wanaweza kuongezwa kwa mkono
  attendees: MeetingAttendee[];
  rsvps?: MeetingRSVP[]; // Wajumbe waliojibu kuwa watakuwepo au kuomba ruhusa
}

export interface MeetingRSVP {
  id: string;
  meetingId: string;
  name: string;
  phone?: string;
  regNumber?: string;
  titleOrRole?: string;
  status: 'attending' | 'leave_requested'; // Nitakuwepo au Naomba Ruhusa
  reason?: string; // Sababu ya kuomba ruhusa kama hatakuwepo
  submittedAt: number;
}

export interface MeetingAttendee {
  id: string;
  name: string;
  regNumber?: string;
  phone?: string;
  titleOrRole?: string; // Cheo / Nafasi (mf. Katibu, Mjumbe, CR)
  signatureDataUrl?: string; // Digital signature image data URL
  signedAt: number;
  signedMethod: 'digital' | 'in_person';
  note?: string; // Mf. 'Kafika kwa wakati', 'Mgeni mualikwa'
}

export interface PosterDraft {
  personName: string;
  personTitle: string;
  reason: string;
  message: string;
  imageUrl: string;
  themeIndex: number;
  position: 'center' | 'top';
  fromText?: string;
}

export interface SystemConfig {
  lines: string[];
  contact: string;
  year: string;
  logo_udom?: string | null;
  logo_udoso?: string | null;
  groups: WhatsAppGroup[];
}

export interface AppStateData {
  version: number;
  lastModified: number;
  config: SystemConfig;
  users: LeaderUser[];
  offices: SecretariatMeta[];
  announcements: AnnouncementPost[];
  shares: PostShare[];
  locks: PostLock[];
  acks: PostAck[];
  reports: ReportEntry[];
  nodays: NoDayEntry[];
  submissions: ReportSubmission[];
  meetings: MeetingAttendanceSession[];
  blobs: Record<string, string>; // In-memory/local persistent blob storage for images/signatures/stamps
}
