import './ui/styles.css';
import { WeDoIstStore } from './ui/state';
import { createPaperDomNodes } from './ui/paperMarkup';
import { DeskSceneController, detectHtmlInCanvasSupport } from './scene/deskScene';
import { Css3dFallbackController } from './ui/fallback3d';

type RenderMode = 'webgl' | 'css3d';

function bootstrap(): void {
  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  const viewport = document.createElement('div');
  viewport.className = 'demo-viewport';
  appRoot.appendChild(viewport);

  const stageMount = document.createElement('div');
  stageMount.style.width = '100%';
  stageMount.style.height = '100%';
  viewport.appendChild(stageMount);

  const nativeHtmlInCanvas = detectHtmlInCanvasSupport();
  const query = new URLSearchParams(window.location.search);
  const forcedMode = query.get('mode');
  let activeMode: RenderMode =
    forcedMode === 'webgl' || forcedMode === 'css3d'
      ? forcedMode
      : nativeHtmlInCanvas
        ? 'webgl'
        : 'css3d';

  const store = new WeDoIstStore();
  if (query.get('all') === '1') {
    store.toggleModule('ai');
    store.toggleModule('gps');
    store.toggleModule('photo');
  }
  let activeWebgl: DeskSceneController | null = null;
  let activeCss3d: Css3dFallbackController | null = null;

  const domNodes = createPaperDomNodes(store, () => {
    activeWebgl?.markTexturesDirty();
  });

  // Dezentes Status-Badge unten rechts + manueller Toggle zum Testen beider Modi
  const statusBar = document.createElement('div');
  statusBar.className = 'renderer-status-bar';
  statusBar.innerHTML = `
    <span class="renderer-status-dot" aria-hidden="true"></span>
    <span data-role="renderer-label"></span>
    <button type="button" class="renderer-mode-toggle" data-role="renderer-toggle">
      Wechseln
    </button>
  `;
  viewport.appendChild(statusBar);

  const statusLabel = statusBar.querySelector<HTMLElement>('[data-role="renderer-label"]');
  const statusToggle = statusBar.querySelector<HTMLButtonElement>('[data-role="renderer-toggle"]');

  const mountMode = (mode: RenderMode) => {
    activeWebgl?.dispose();
    activeWebgl = null;
    activeCss3d?.dispose();
    activeCss3d = null;

    activeMode = mode;

    if (mode === 'webgl') {
      try {
        activeWebgl = new DeskSceneController(stageMount, domNodes, store.getState());
      } catch {
        // Sicherer Rückfall auf CSS-3D, falls WebGL-Kontext nicht verfügbar ist
        activeMode = 'css3d';
        activeCss3d = new Css3dFallbackController(stageMount, domNodes, store.getState());
      }
    } else {
      activeCss3d = new Css3dFallbackController(stageMount, domNodes, store.getState());
    }

    if (statusLabel) {
      statusLabel.textContent =
        activeMode === 'webgl'
          ? 'Renderer: HTML-in-Canvas (WebGL)'
          : 'Renderer: CSS-3D Fallback';
    }
    if (statusToggle) {
      statusToggle.textContent =
        activeMode === 'webgl' ? 'CSS-3D testen' : 'WebGL testen';
    }
  };

  store.subscribe((nextState) => {
    domNodes.syncFromState(nextState);
    activeWebgl?.syncModules(nextState);
    activeCss3d?.syncModules(nextState);
  });

  statusToggle?.addEventListener('click', () => {
    mountMode(activeMode === 'webgl' ? 'css3d' : 'webgl');
  });

  mountMode(activeMode);
}

bootstrap();
