import { AppStateData } from './types';
import { DEFAULT_CONFIG, DEFAULT_LEADERS, SECRETARIATS } from './constants';

const DB_KEY = 'udoso_cnms_master_state_v1';
const SYNC_CHANNEL_NAME = 'udoso_cnms_cross_device_sync_channel';

// Initial state builder
export function createInitialState(): AppStateData {
  return {
    version: 1,
    lastModified: Date.now(),
    config: DEFAULT_CONFIG,
    users: DEFAULT_LEADERS,
    offices: SECRETARIATS,
    announcements: [
      {
        id: 'ann-init-1',
        title: 'Mapokezi Rasmi ya Wanafunzi wa Mwaka wa Kwanza 2026/2027',
        body: 'Ofisi ya Gavana na Sekretarieti zote zinapenda kuwakaribisha wanafunzi wote wa Mwaka wa Kwanza katika Ndaki ya Sayansi Asilia na Hisabati (CNMS). Tafadhali zingatia miongozo na ratiba zilizotolewa.',
        files: [],
        audience: { type: 'all' },
        office: 'og',
        by: 'og3',
        byName: 'Michael Fabian Jibulika',
        at: Date.now() - 3600 * 24 * 3 * 1000,
        needShare: true,
        groups: ['y1', 'y2', 'y3'],
      },
    ],
    shares: [
      {
        id: 'ann-init-1_y1',
        post: 'ann-init-1',
        group: 'y1',
        by: 'og3',
        byName: 'Michael Fabian Jibulika',
        sentAt: Date.now() - 3600 * 24 * 2 * 1000,
        at: Date.now() - 3600 * 24 * 2 * 1000,
        via: 'mfumo',
      },
    ],
    locks: [],
    acks: [],
    reports: [
      {
        id: 'rep-init-1',
        office: 'og',
        date: '2026-10-02',
        tukio: 'Ushiriki katika kikao cha dharura cha maandalizi ya mapokezi ya wanafunzi wa mwaka wa kwanza',
        utekelezaji:
          'Ofisi ya Gavana ilishiriki katika kikao cha dharura kilichofanyika kwa njia ya mtandao, kikihusisha Mawaziri, Magavana, Naibu Magavana na Makatibu Wakuu.',
        hatua: 'Kwa taarifa',
        by: 'og3',
        byName: 'Michael Fabian Jibulika',
        at: Date.now() - 3600 * 24 * 10 * 1000,
      },
      {
        id: 'rep-init-2',
        office: 'og',
        date: '2026-10-05',
        tukio: 'Uratibu wa mawasiliano ya wajumbe wa Kamati ya Mapokezi ya wanafunzi wa mwaka wa kwanza',
        utekelezaji:
          'Ofisi ya Gavana iliratibu kuwaongeza wajumbe wote wa Kamati ya Mapokezi katika kundi rasmi la mawasiliano la WhatsApp kwa ajili ya kurahisisha mawasiliano na uratibu wa majukumu.',
        hatua: 'Zoezi limekamilika',
        by: 'og3',
        byName: 'Michael Fabian Jibulika',
        at: Date.now() - 3600 * 24 * 8 * 1000,
      },
      {
        id: 'rep-init-3',
        office: 'elimu',
        date: '2026-10-08',
        tukio: 'Uratibu wa malipo ya ada ya malazi ya muda wa ziada kwa wanafunzi wanaofanya mitihani ya nyongeza na maalumu',
        utekelezaji:
          'Sekretarieti, kwa kushirikiana na Ofisi ya Mhasibu, ilipokea na kuratibu orodha ya majina ya wanafunzi pamoja na namba za malipo (Control Numbers).',
        hatua: 'Zoezi limekamilika',
        by: 'el1',
        byName: 'Sabato S. Magendo',
        at: Date.now() - 3600 * 24 * 7 * 1000,
      },
    ],
    nodays: [],
    submissions: [],
    meetings: [
      {
        id: 'meet-init-1',
        title: 'Kikao cha Kamati ya Utendaji (EXCOM) - Maandalizi ya Semesta',
        office: 'og',
        location: 'Chumba cha Mikutano, Ghorofa ya 2, Utawala CNMS',
        date: new Date().toISOString().slice(0, 10),
        startTime: '10:00',
        endTime: '12:30',
        agenda: '1. Kufungua kikao\n2. Tathmini ya mapokezi ya wanafunzi wapya\n3. Ratiba ya matukio ya michezo na taaluma\n4. Mengiyo',
        chairperson: 'Paul Elias Mashini (Gavana)',
        secretary: 'Michael Fabian Jibulika (Katibu Mkuu Mtendaji)',
        createdById: 'og3',
        createdByName: 'Michael Fabian Jibulika',
        createdAt: Date.now() - 3600 * 1000 * 2,
        status: 'active',
        allowManualEntry: true,
        attendees: [
          {
            id: 'att-1',
            name: 'Michael Fabian Jibulika',
            regNumber: 'T/UDOM/2023/001',
            phone: '0774303194',
            titleOrRole: 'Katibu Mkuu Mtendaji (Ofisi ya Gavana)',
            signedAt: Date.now() - 3600 * 1000,
            signedMethod: 'digital',
            note: 'Mhudhuriaji namba 1',
          },
          {
            id: 'att-2',
            name: 'Sabato S. Magendo',
            regNumber: 'T/UDOM/2023/044',
            phone: '0743339820',
            titleOrRole: 'Katibu (Elimu na Uvumbuzi)',
            signedAt: Date.now() - 3600 * 800,
            signedMethod: 'digital',
            note: 'Ameshiriki',
          },
        ],
      },
    ],
    blobs: {},
  };
}

class StorageSyncService {
  private state: AppStateData;
  private listeners: Set<(state: AppStateData) => void> = new Set();
  private broadcastChannel: BroadcastChannel | null = null;
  private syncTimer: any = null;

  constructor() {
    this.state = this.loadFromStorage();

    // Listen for tab/window changes using BroadcastChannel & window storage events
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        this.broadcastChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
        this.broadcastChannel.onmessage = (event) => {
          if (event.data && event.data.type === 'SYNC_STATE' && event.data.state) {
            this.handleRemoteState(event.data.state);
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel not available:', e);
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (e) => {
        if (e.key === DB_KEY && e.newValue) {
          try {
            const parsed = JSON.parse(e.newValue);
            this.handleRemoteState(parsed);
          } catch (err) {
            console.error('Failed to parse storage event state', err);
          }
        }
      });

      // Poll periodically or when coming back online
      window.addEventListener('online', () => {
        this.syncWithServerOrStorage();
      });
    }
  }

  private loadFromStorage(): AppStateData {
    if (typeof window === 'undefined') return createInitialState();
    try {
      const saved = localStorage.getItem(DB_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with initial state to guarantee all keys exist
        const initial = createInitialState();
        return {
          ...initial,
          ...parsed,
          config: { ...initial.config, ...(parsed.config || {}) },
          users: parsed.users?.length ? parsed.users : initial.users,
          offices: parsed.offices?.length ? parsed.offices : initial.offices,
          reports: parsed.reports || [],
          announcements: parsed.announcements || [],
          meetings: parsed.meetings || initial.meetings,
          blobs: parsed.blobs || {},
        };
      }
    } catch (e) {
      console.error('Error reading localStorage:', e);
    }
    const initial = createInitialState();
    this.saveToStorage(initial, false);
    return initial;
  }

  private saveToStorage(state: AppStateData, broadcast = true) {
    if (typeof window === 'undefined') return;
    try {
      state.lastModified = Date.now();
      localStorage.setItem(DB_KEY, JSON.stringify(state));
      if (broadcast && this.broadcastChannel) {
        this.broadcastChannel.postMessage({ type: 'SYNC_STATE', state });
      }
    } catch (e) {
      console.error('Failed to persist to localStorage:', e);
    }
  }

  private handleRemoteState(remoteState: AppStateData) {
    if (!remoteState || !remoteState.lastModified) return;
    if (remoteState.lastModified > this.state.lastModified) {
      this.state = remoteState;
      this.notifyListeners();
    }
  }

  public getState(): AppStateData {
    return this.state;
  }

  public updateState(updater: (prev: AppStateData) => AppStateData | void) {
    const copy = JSON.parse(JSON.stringify(this.state)) as AppStateData;
    const result = updater(copy);
    this.state = result || copy;
    this.saveToStorage(this.state, true);
    this.notifyListeners();
  }

  public subscribe(listener: (state: AppStateData) => void): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    for (const listener of this.listeners) {
      try {
        listener(this.state);
      } catch (e) {
        console.error('Error in state listener:', e);
      }
    }
  }

  public syncWithServerOrStorage() {
    const loaded = this.loadFromStorage();
    if (loaded.lastModified >= this.state.lastModified) {
      this.state = loaded;
      this.notifyListeners();
    }
  }

  // Export full JSON backup
  public exportBackupJson(): string {
    return JSON.stringify(this.state, null, 2);
  }

  // Import JSON backup
  public importBackupJson(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString) as AppStateData;
      if (!data || !Array.isArray(data.users)) {
        throw new Error('Faili halina muundo sahihi wa UDOSO-CNMS.');
      }
      data.lastModified = Date.now();
      this.state = data;
      this.saveToStorage(this.state, true);
      this.notifyListeners();
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }

  // Reset to default
  public resetToFactory() {
    const initial = createInitialState();
    this.state = initial;
    this.saveToStorage(this.state, true);
    this.notifyListeners();
  }
}

export const syncService = new StorageSyncService();
