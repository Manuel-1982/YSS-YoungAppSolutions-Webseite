import { paintProceduralDeskCanvas } from '../scene/proceduralTextures';
import { type PaperDomNodes } from './paperMarkup';
import { type DemoState, type ModuleId } from './state';

/**
 * Pfad B (CSS-3D Fallback für Safari, Firefox & Browser ohne texElementImage2D):
 * Rendert exakt denselben interaktiven HTML-Kern und dieselben 4 Modul-Laschen
 * als geschmeidiges CSS-3D-Pop-up-Faltblatt auf derselben prozedural gekörnten Schreibtisch-Optik.
 */
export class Css3dFallbackController {
  private readonly container: HTMLElement;
  private readonly root: HTMLDivElement;
  private readonly stage: HTMLDivElement;
  private readonly deskBgCanvas: HTMLCanvasElement;
  private readonly lampGlow: HTMLDivElement;
  private readonly domNodes: PaperDomNodes;
  private readonly flapWrappers: Record<ModuleId, HTMLDivElement>;
  private readonly resizeObserver: ResizeObserver;

  constructor(container: HTMLElement, domNodes: PaperDomNodes, initialState: DemoState) {
    this.container = container;
    this.domNodes = domNodes;

    this.root = document.createElement('div');
    this.root.className = 'css3d-desk';

    // Prozedurale Anthrazit/Tiefgrün-Schreibtischunterlage
    this.deskBgCanvas = document.createElement('canvas');
    this.deskBgCanvas.className = 'css3d-desk-canvas';
    paintProceduralDeskCanvas(this.deskBgCanvas);
    this.root.appendChild(this.deskBgCanvas);

    // Warmer Lampenlichtkegel von links oben
    this.lampGlow = document.createElement('div');
    this.lampGlow.className = 'css3d-lamp-glow';
    this.root.appendChild(this.lampGlow);

    // 3D-Perspektivbühne
    const perspectiveWrap = document.createElement('div');
    perspectiveWrap.className = 'css3d-perspective';

    this.stage = document.createElement('div');
    this.stage.className = 'css3d-fold-assembly';

    // Reset inline WebGL-Transforms auf den DOM-Elementen
    this.resetElementInlineTransforms(domNodes.mainSheet);
    (Object.values(domNodes.flaps) as HTMLElement[]).forEach((el) =>
      this.resetElementInlineTransforms(el),
    );

    // Hauptblatt + 4 physisch angehängte 3D-Falzlaschen
    const sheetAnchor = document.createElement('div');
    sheetAnchor.className = 'css3d-sheet-anchor';
    sheetAnchor.appendChild(domNodes.mainSheet);

    const makeFlapWrapper = (mod: ModuleId, slotClass: string): HTMLDivElement => {
      const wrap = document.createElement('div');
      wrap.className = `css3d-flap-hinge ${slotClass}`;

      const castShadow = document.createElement('div');
      castShadow.className = 'css3d-flap-shadow';
      wrap.appendChild(castShadow);

      const leaf = document.createElement('div');
      leaf.className = 'css3d-flap-leaf';
      leaf.appendChild(domNodes.flaps[mod]);
      wrap.appendChild(leaf);

      sheetAnchor.appendChild(wrap);
      return wrap;
    };

    this.flapWrappers = {
      privacy: makeFlapWrapper('privacy', 'css3d-flap-hinge--left'),
      ai: makeFlapWrapper('ai', 'css3d-flap-hinge--top'),
      gps: makeFlapWrapper('gps', 'css3d-flap-hinge--right-top'),
      photo: makeFlapWrapper('photo', 'css3d-flap-hinge--right-bottom'),
    };

    this.stage.appendChild(sheetAnchor);
    perspectiveWrap.appendChild(this.stage);
    this.root.appendChild(perspectiveWrap);
    this.container.appendChild(this.root);

    this.syncModules(initialState);
    this.root.addEventListener('pointermove', this.handlePointerMove);

    this.resizeObserver = new ResizeObserver(() => this.updateScale());
    this.resizeObserver.observe(this.container);
    this.updateScale();
  }

  private resetElementInlineTransforms(el: HTMLElement): void {
    el.style.transform = '';
    el.style.opacity = '';
    el.style.width = '';
    el.style.height = '';
    el.style.pointerEvents = '';
  }

  public syncModules(state: DemoState): void {
    (Object.keys(this.flapWrappers) as ModuleId[]).forEach((mod) => {
      this.flapWrappers[mod].classList.toggle('is-open', state.modules[mod]);
    });
  }

  private handlePointerMove = (e: PointerEvent): void => {
    const rect = this.root.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    // Subtile Lichtreaktion auf Schreibtisch und Papieroberfläche
    this.root.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
    this.root.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);

    const tiltY = (nx - 0.5) * 4.5;
    const tiltX = 10 - (ny - 0.5) * 3.5;
    this.stage.style.setProperty('--stage-rx', `${tiltX.toFixed(2)}deg`);
    this.stage.style.setProperty('--stage-ry', `${tiltY.toFixed(2)}deg`);
  };

  private updateScale(): void {
    const w = this.container.clientWidth || 860;
    const h = this.container.clientHeight || 540;
    // Gesamtbreite mit offenen Laschen ~860px, Gesamthöhe mit Top-Lasche ~500px
    const scaleX = (w - 28) / 860;
    const scaleY = (h - 36) / 510;
    const scale = Math.max(0.45, Math.min(1.04, Math.min(scaleX, scaleY)));
    this.stage.style.setProperty('--stage-scale', scale.toFixed(3));
  }

  public dispose(): void {
    this.resizeObserver.disconnect();
    this.root.removeEventListener('pointermove', this.handlePointerMove);
    this.resetElementInlineTransforms(this.domNodes.mainSheet);
    (Object.values(this.domNodes.flaps) as HTMLElement[]).forEach((el) =>
      this.resetElementInlineTransforms(el),
    );
    this.root.remove();
  }
}
