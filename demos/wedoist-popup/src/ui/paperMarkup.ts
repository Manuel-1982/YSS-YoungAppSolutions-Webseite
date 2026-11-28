import { type DemoState, type ModuleId, WeDoIstStore } from './state';

export interface PaperDomNodes {
  mainSheet: HTMLDivElement;
  flaps: Record<ModuleId, HTMLDivElement>;
  syncFromState: (state: DemoState) => void;
}

const MODULE_META: { id: ModuleId; label: string; short: string }[] = [
  { id: 'privacy', label: 'Privat, Team & Einfach-Modus', short: 'Privat & Fokus' },
  { id: 'ai', label: 'KI-Command-Center (Markdown)', short: 'KI-Center' },
  { id: 'gps', label: 'Orts-Erinnerung (Geofencing)', short: 'Geofencing' },
  { id: 'photo', label: 'Fotos, Todoist-Import & Backups', short: 'Fotos & Sync' },
];

const WEDOIST_MARK_SVG = `
<svg viewBox="0 0 64 64" width="22" height="22" aria-hidden="true" class="wd-brand-icon">
  <rect width="64" height="64" rx="15" fill="#dc4c3e"/>
  <path d="M13 33l9 9 20-20" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M25 35l8 8 18-18" stroke="#ffd4cf" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>
`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function createPaperDomNodes(
  store: WeDoIstStore,
  onVisualDirty: () => void,
): PaperDomNodes {
  // === HAUPTBLATT (Welt 1 – Bewährter Kern) ===
  const mainSheet = document.createElement('div');
  mainSheet.className = 'paper-sheet paper-sheet--main';
  mainSheet.setAttribute('drawable', '');
  mainSheet.dataset.sheetId = 'main';

  mainSheet.innerHTML = `
    <div class="paper-sheen" aria-hidden="true"></div>
    <div class="paper-main-layout">
      <div class="paper-main-content">
        <header class="wd-sheet-head">
          <div class="wd-sheet-brand">
            ${WEDOIST_MARK_SVG}
            <span class="wd-sheet-title">WeDoIst</span>
            <span class="wd-core-pill">Kern</span>
          </div>
          <span class="wd-open-count" data-role="task-count">3 offen</span>
        </header>

        <form class="wd-quickadd-form" data-role="quickadd-form">
          <input
            type="text"
            class="wd-quickadd-input"
            data-role="quickadd-input"
            placeholder="+ Morgen 14:30 Prüfen #Montage p1"
            autocomplete="off"
            aria-label="Neue Aufgabe hinzufügen"
          />
          <button type="submit" class="wd-quickadd-btn" title="Aufgabe hinzufügen">+</button>
        </form>

        <ul class="wd-task-list" data-role="task-list"></ul>
      </div>

      <aside class="wd-edge-rail" aria-label="Wunsch-Module aus Welt 2">
        <span class="wd-edge-rail__label">Module</span>
        <div class="wd-edge-switches" data-role="module-switches">
          ${MODULE_META.map(
            (m) => `
            <button
              type="button"
              class="wd-rail-switch"
              data-mod-toggle="${m.id}"
              title="${m.label}"
              aria-pressed="false"
            >
              <span class="wd-rail-dot"></span>
              <span class="wd-rail-text">${m.short}</span>
            </button>
          `,
          ).join('')}
        </div>
      </aside>
    </div>
  `;

  // === LASCHE 1: PRIVAT-TRESOR & TEAM-TRENNUNG (Links) ===
  const privacyFlap = document.createElement('div');
  privacyFlap.className = 'paper-sheet paper-flap paper-flap--left';
  privacyFlap.setAttribute('drawable', '');
  privacyFlap.dataset.sheetId = 'privacy';
  privacyFlap.innerHTML = `
    <div class="paper-crease paper-crease--right" aria-hidden="true"></div>
    <div class="paper-sheen" aria-hidden="true"></div>
    <div class="flap-head">
      <span class="flap-tag flap-tag--emerald">Modul 1</span>
      <strong class="flap-title">Privat &amp; Einfach-Modus</strong>
    </div>
    <div class="flap-seg" role="group" aria-label="Bereich wechseln">
      <button type="button" class="flap-seg-btn is-active" data-privacy-view="shared">Team</button>
      <button type="button" class="flap-seg-btn" data-privacy-view="private">Privat</button>
    </div>
    <div class="flap-body" data-role="privacy-body"></div>
  `;

  // === LASCHE 2: KI-COMMAND-CENTER (Oben) ===
  const aiFlap = document.createElement('div');
  aiFlap.className = 'paper-sheet paper-flap paper-flap--top';
  aiFlap.setAttribute('drawable', '');
  aiFlap.dataset.sheetId = 'ai';
  aiFlap.innerHTML = `
    <div class="paper-crease paper-crease--bottom" aria-hidden="true"></div>
    <div class="paper-sheen" aria-hidden="true"></div>
    <div class="flap-top-row">
      <div class="flap-top-left">
        <span class="flap-tag flap-tag--indigo">Modul 2</span>
        <strong class="flap-title">KI-Command-Center</strong>
        <p class="flap-mini-line">Entwurf → Bereit → Erledigt · 1-Klick Markdown-Export</p>
      </div>
      <button type="button" class="flap-action-btn flap-action-btn--indigo" data-role="ai-copy-btn">
        Prompt kopieren
      </button>
    </div>
  `;

  // === LASCHE 3: GPS-ORTS-ERINNERUNG (Rechts oben) ===
  const gpsFlap = document.createElement('div');
  gpsFlap.className = 'paper-sheet paper-flap paper-flap--right-top';
  gpsFlap.setAttribute('drawable', '');
  gpsFlap.dataset.sheetId = 'gps';
  gpsFlap.innerHTML = `
    <div class="paper-crease paper-crease--left" aria-hidden="true"></div>
    <div class="paper-sheen" aria-hidden="true"></div>
    <div class="flap-head">
      <span class="flap-tag flap-tag--sky">Modul 3</span>
      <strong class="flap-title">GPS-Erinnerung</strong>
    </div>
    <div class="flap-gps-chips">
      <button type="button" class="flap-chip is-active" data-gps-site="baustelle">Baustelle Süd</button>
      <button type="button" class="flap-chip" data-gps-site="baumarkt">Baumarkt</button>
    </div>
    <div class="flap-gps-status" data-role="gps-status"></div>
  `;

  // === LASCHE 4: WÄHLBARE FOTO-KOMPRIMIERUNG (Rechts unten) ===
  const photoFlap = document.createElement('div');
  photoFlap.className = 'paper-sheet paper-flap paper-flap--right-bottom';
  photoFlap.setAttribute('drawable', '');
  photoFlap.dataset.sheetId = 'photo';
  photoFlap.innerHTML = `
    <div class="paper-crease paper-crease--left" aria-hidden="true"></div>
    <div class="paper-sheen" aria-hidden="true"></div>
    <div class="flap-head">
      <span class="flap-tag flap-tag--amber">Modul 4</span>
      <strong class="flap-title">Fotos, Import &amp; Backups</strong>
    </div>
    <button type="button" class="flap-photo-toggle" data-role="photo-toggle">
      <span class="flap-photo-pill" data-role="photo-pill"></span>
      <span class="flap-photo-label" data-role="photo-label"></span>
    </button>
    <div class="flap-photo-meter" data-role="photo-meter"></div>
  `;

  const flaps: Record<ModuleId, HTMLDivElement> = {
    privacy: privacyFlap,
    ai: aiFlap,
    gps: gpsFlap,
    photo: photoFlap,
  };

  // === EVENT-BINDINGS ===
  const form = mainSheet.querySelector<HTMLFormElement>('[data-role="quickadd-form"]');
  const input = mainSheet.querySelector<HTMLInputElement>('[data-role="quickadd-input"]');
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (store.addTaskFromQuickAdd(input.value)) {
        input.value = '';
        onVisualDirty();
      }
    });
    input.addEventListener('input', () => onVisualDirty());
  }

  const taskListEl = mainSheet.querySelector<HTMLUListElement>('[data-role="task-list"]');
  if (taskListEl) {
    taskListEl.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-task-toggle]');
      if (!btn) return;
      const id = btn.getAttribute('data-task-toggle');
      if (id) {
        store.toggleTask(id);
        onVisualDirty();
      }
    });
  }

  mainSheet.querySelectorAll<HTMLButtonElement>('[data-mod-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mod = btn.getAttribute('data-mod-toggle') as ModuleId | null;
      if (mod) {
        store.toggleModule(mod);
        onVisualDirty();
      }
    });
  });

  privacyFlap.querySelectorAll<HTMLButtonElement>('[data-privacy-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-privacy-view') as 'shared' | 'private' | null;
      if (view) {
        store.setPrivacyView(view);
        onVisualDirty();
      }
    });
  });

  const aiCopyBtn = aiFlap.querySelector<HTMLButtonElement>('[data-role="ai-copy-btn"]');
  if (aiCopyBtn) {
    aiCopyBtn.addEventListener('click', () => {
      store.triggerAiPromptCopy();
      onVisualDirty();
    });
  }

  gpsFlap.querySelectorAll<HTMLButtonElement>('[data-gps-site]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const site = btn.getAttribute('data-gps-site') as 'baustelle' | 'baumarkt' | null;
      if (site) {
        store.selectGpsSite(site);
        onVisualDirty();
      }
    });
  });

  const photoBtn = photoFlap.querySelector<HTMLButtonElement>('[data-role="photo-toggle"]');
  if (photoBtn) {
    photoBtn.addEventListener('click', () => {
      store.togglePhotoCompression();
      onVisualDirty();
    });
  }

  // === STATE-TO-DOM SYNC ===
  const syncFromState = (state: DemoState) => {
    const openCount = state.tasks.filter((t) => !t.completed).length;
    const countEl = mainSheet.querySelector<HTMLElement>('[data-role="task-count"]');
    if (countEl) {
      countEl.textContent = `${openCount} offen`;
    }

    if (taskListEl) {
      taskListEl.innerHTML = state.tasks
        .slice(0, 5)
        .map(
          (t) => `
          <li class="wd-task-row ${t.completed ? 'is-done' : ''}">
            <button
              type="button"
              class="wd-task-check wd-task-check--p${t.priority} ${t.completed ? 'is-checked' : ''}"
              data-task-toggle="${t.id}"
              aria-label="Aufgabe abhaken: ${escapeHtml(t.title)}"
            >✓</button>
            <div class="wd-task-meta">
              <span class="wd-task-title">${escapeHtml(t.title)}</span>
              <span class="wd-task-sub">
                <span class="wd-task-due">${escapeHtml(t.due)}</span>
                <span class="wd-task-proj">${escapeHtml(t.project)}</span>
              </span>
            </div>
          </li>
        `,
        )
        .join('');
    }

    mainSheet.querySelectorAll<HTMLButtonElement>('[data-mod-toggle]').forEach((btn) => {
      const mod = btn.getAttribute('data-mod-toggle') as ModuleId;
      const on = state.modules[mod];
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    // Privacy flap content
    privacyFlap.querySelectorAll<HTMLButtonElement>('[data-privacy-view]').forEach((btn) => {
      const view = btn.getAttribute('data-privacy-view');
      btn.classList.toggle('is-active', view === state.privacyView);
    });
    const privacyBody = privacyFlap.querySelector<HTMLElement>('[data-role="privacy-body"]');
    if (privacyBody) {
      if (state.privacyView === 'shared') {
        privacyBody.innerHTML = `
          <div class="flap-folder-item"><span class="dot dot--blue"></span>#Montage · Team</div>
          <div class="flap-folder-item"><span class="dot dot--green"></span>#Einkauf · Geteilt</div>
          <div class="flap-note">Liste, Kanban &amp; Einfach-Modus</div>
        `;
      } else {
        privacyBody.innerHTML = `
          <div class="flap-folder-item flap-folder-item--lock"><span class="dot dot--red"></span>Steuer Q4 · Gesperrt</div>
          <div class="flap-folder-item flap-folder-item--lock"><span class="dot dot--red"></span>Fokus-Projekt · Nur ich</div>
          <div class="flap-note">Strikt privat · Realtime-Sync</div>
        `;
      }
    }

    // AI flap button
    if (aiCopyBtn) {
      aiCopyBtn.textContent = state.aiPromptCopied ? '✓ Prompt kopiert' : 'Prompt kopieren';
      aiCopyBtn.classList.toggle('is-copied', state.aiPromptCopied);
    }

    // GPS flap
    gpsFlap.querySelectorAll<HTMLButtonElement>('[data-gps-site]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-gps-site') === state.gpsActiveSite);
    });
    const gpsStatus = gpsFlap.querySelector<HTMLElement>('[data-role="gps-status"]');
    if (gpsStatus) {
      const siteText =
        state.gpsActiveSite === 'baustelle'
          ? 'Ankunft 150 m · Raum 102'
          : 'Verlassen · Einkaufsliste';
      gpsStatus.innerHTML = state.gpsTriggered
        ? `<span class="gps-pulse"></span><strong>Ankunft erkannt:</strong> ${siteText}`
        : `<span class="gps-idle"></span>${siteText}`;
    }

    // Photo flap
    const photoPill = photoFlap.querySelector<HTMLElement>('[data-role="photo-pill"]');
    const photoLabel = photoFlap.querySelector<HTMLElement>('[data-role="photo-label"]');
    const photoMeter = photoFlap.querySelector<HTMLElement>('[data-role="photo-meter"]');
    if (photoPill && photoLabel && photoMeter) {
      photoBtn?.classList.toggle('is-compressed', state.photoCompressed);
      photoPill.textContent = state.photoCompressed ? '~200 KB' : 'Original';
      photoLabel.textContent = state.photoCompressed ? 'Spartarif aktiv' : 'Volle Auflösung';
      photoMeter.innerHTML = state.photoCompressed
        ? `<div class="photo-bar"><span style="width:12%"></span></div><small>Todoist-Import &amp; .json-Backup</small>`
        : `<div class="photo-bar photo-bar--full"><span style="width:100%"></span></div><small>4,2 MB + Auto-Snapshot</small>`;
    }

    onVisualDirty();
  };

  syncFromState(store.getState());

  return {
    mainSheet,
    flaps,
    syncFromState,
  };
}
