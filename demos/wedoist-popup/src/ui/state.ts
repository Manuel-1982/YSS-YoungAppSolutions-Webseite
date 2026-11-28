export type ModuleId = 'privacy' | 'ai' | 'gps' | 'photo';

export interface TaskItem {
  id: string;
  title: string;
  project: string;
  priority: 1 | 2 | 3 | 4;
  due: string;
  completed: boolean;
}

export interface DemoState {
  tasks: TaskItem[];
  modules: Record<ModuleId, boolean>;
  privacyView: 'shared' | 'private';
  aiPromptCopied: boolean;
  gpsActiveSite: 'baustelle' | 'baumarkt';
  gpsTriggered: boolean;
  photoCompressed: boolean;
}

type Listener = (state: DemoState) => void;

const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Aufmaß & Zargentiefe Raum 102 prüfen',
    project: '#Montage',
    priority: 1,
    due: 'Heute 14:00',
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Angebot Familie Weber versenden',
    project: '#Büro',
    priority: 2,
    due: 'Morgen',
    completed: false,
  },
  {
    id: 'task-3',
    title: 'Dichtungsbänder nachbestellen',
    project: '#Einkauf',
    priority: 3,
    due: 'Freitag',
    completed: false,
  },
];

export class WeDoIstStore {
  private state: DemoState;
  private listeners = new Set<Listener>();

  constructor() {
    this.state = {
      tasks: INITIAL_TASKS.map((t) => ({ ...t })),
      modules: {
        privacy: true,
        ai: false,
        gps: false,
        photo: false,
      },
      privacyView: 'shared',
      aiPromptCopied: false,
      gpsActiveSite: 'baustelle',
      gpsTriggered: false,
      photoCompressed: true,
    };
  }

  public getState(): DemoState {
    return this.state;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn(this.state));
  }

  public addTaskFromQuickAdd(rawInput: string): boolean {
    const trimmed = rawInput.trim().replace(/^\+\s*/, '');
    if (!trimmed) return false;

    let rest = trimmed;

    const projMatch = rest.match(/#([A-Za-zÄÖÜäöüß0-9_-]+)/);
    const project = projMatch ? `#${projMatch[1]}` : '#Eingang';
    rest = rest.replace(/#[A-Za-zÄÖÜäöüß0-9_-]+/g, '');

    const prioMatch = rest.match(/(?:^|\s)!?p([1-4])\b/i);
    const priority = (prioMatch ? Number(prioMatch[1]) : 4) as 1 | 2 | 3 | 4;
    rest = rest.replace(/(?:^|\s)!?p[1-4]\b/gi, ' ');
    rest = rest.replace(/!ai:[A-Za-z0-9_-]+/gi, '');

    const dueRegex =
      /\b(heute|morgen|übermorgen|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|täglich|werktags)(?:\s+\d{1,2}(?::\d{2})?\s*(?:uhr)?)?/i;
    const dueMatch = rest.match(dueRegex);
    const due = dueMatch
      ? dueMatch[0].charAt(0).toUpperCase() + dueMatch[0].slice(1)
      : 'Ohne Frist';
    rest = rest.replace(dueRegex, '');

    const title = rest.replace(/\s+/g, ' ').trim() || trimmed;

    this.state = {
      ...this.state,
      tasks: [
        {
          id: `task-${Date.now()}`,
          title,
          project,
          priority,
          due,
          completed: false,
        },
        ...this.state.tasks,
      ],
    };
    this.emit();
    return true;
  }

  public toggleTask(taskId: string): void {
    this.state = {
      ...this.state,
      tasks: this.state.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t,
      ),
    };
    this.emit();
  }

  public toggleModule(mod: ModuleId): void {
    this.state = {
      ...this.state,
      modules: {
        ...this.state.modules,
        [mod]: !this.state.modules[mod],
      },
    };
    this.emit();
  }

  public setPrivacyView(view: 'shared' | 'private'): void {
    this.state = { ...this.state, privacyView: view };
    this.emit();
  }

  public triggerAiPromptCopy(): void {
    const promptText = [
      '### KI-Arbeitsauftrag (WeDoIst)',
      '- Projekt: Kundenportal & Aufmaß',
      '- Aufgabe: PDF-Bericht mit optionaler Foto-Komprimierung (~200 KB) ergänzen',
      '- Status: Bereit für Umsetzung',
    ].join('\n');

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(promptText).catch(() => {
        /* Clipboard fallback ignored in restricted contexts */
      });
    }

    this.state = { ...this.state, aiPromptCopied: true };
    this.emit();

    window.setTimeout(() => {
      this.state = { ...this.state, aiPromptCopied: false };
      this.emit();
    }, 2000);
  }

  public selectGpsSite(site: 'baustelle' | 'baumarkt'): void {
    this.state = { ...this.state, gpsActiveSite: site, gpsTriggered: true };
    this.emit();
  }

  public togglePhotoCompression(): void {
    this.state = { ...this.state, photoCompressed: !this.state.photoCompressed };
    this.emit();
  }
}
