import * as THREE from 'three';
import { createDeskMaterial, type DeskUniforms } from '../shaders/deskShader';
import { createProceduralTextures } from './proceduralTextures';
import { PaperFlap, type WebGL2HtmlInCanvasContext } from './paperFlap';
import { type DemoState, type ModuleId } from '../ui/state';
import { type PaperDomNodes } from '../ui/paperMarkup';

export interface DrawableCanvasElement extends HTMLCanvasElement {
  requestPaint?: () => void;
}

export function detectHtmlInCanvasSupport(): boolean {
  return (
    typeof WebGL2RenderingContext !== 'undefined' &&
    typeof (WebGL2RenderingContext.prototype as WebGL2HtmlInCanvasContext).texElementImage2D ===
      'function'
  );
}

/**
 * Pfad A: WebGL + Three.js Pop-up-Faltblatt-Szene mit:
 * - dunkler, matter Schreibtischunterlage (prozedural gekörnt)
 * - warmer 3D-Schreibtischlampe von links oben + echten weichen Schatten
 * - elastisch gebogenen Papierlaschen auf PlaneGeometry
 * - HTML-in-Canvas (gl.texElementImage2D) + präzisem Hit-Testing-Routing
 */
export class DeskSceneController {
  private readonly container: HTMLElement;
  private readonly canvas: DrawableCanvasElement;
  private readonly overlayHost: HTMLDivElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly deskUniforms: DeskUniforms;
  private readonly lampLight: THREE.SpotLight;
  private readonly mainFlap: PaperFlap;
  private readonly moduleFlaps: Record<ModuleId, PaperFlap>;
  private readonly allFlaps: PaperFlap[];
  private readonly supportsNativeTexElement: boolean;

  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2(0, 0);
  private readonly smoothPointer = new THREE.Vector2(0, 0);
  private readonly mouseUv = new THREE.Vector2(0.5, 0.5);
  private readonly deskPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly clock = new THREE.Clock();

  private rafId = 0;
  private resizeObserver: ResizeObserver | null = null;
  private textureDirty = true;
  private disposed = false;

  // Pixel-zu-3D-Verhältnis (100 CSS-px = 1.0 World-Unit)
  private readonly pixelsPerUnit = 100;

  constructor(container: HTMLElement, domNodes: PaperDomNodes, initialState: DemoState) {
    this.container = container;
    this.supportsNativeTexElement = detectHtmlInCanvasSupport();

    // <canvas layoutsubtree content="drawable"> gemäß HTML-in-Canvas Spec
    this.canvas = document.createElement('canvas') as DrawableCanvasElement;
    this.canvas.className = 'desk-webgl-canvas';
    this.canvas.setAttribute('layoutsubtree', '');
    this.canvas.setAttribute('content', 'drawable');
    this.container.appendChild(this.canvas);

    // Interaktive Overlay-Hülle für Pointer-Routing & Nicht-157 WebGL-Modus
    this.overlayHost = document.createElement('div');
    this.overlayHost.className = this.supportsNativeTexElement
      ? 'webgl-dom-host webgl-dom-host--native'
      : 'webgl-dom-host webgl-dom-host--hybrid';

    if (this.supportsNativeTexElement) {
      // In Chrome/Edge 157+ leben die drawable-Kinder direkt im <canvas layoutsubtree>
      this.canvas.appendChild(domNodes.mainSheet);
      (Object.values(domNodes.flaps) as HTMLElement[]).forEach((el) =>
        this.canvas.appendChild(el),
      );
      this.canvas.addEventListener('paint', this.handleCanvasPaint);
    } else {
      // Im manuellen WebGL-Testmodus auf älteren Browsern liegen die echten DOM-Elemente
      // deckungsgleich per 3D-Matrix über den beleuchteten WebGL-Papierflächen
      this.overlayHost.appendChild(domNodes.mainSheet);
      (Object.values(domNodes.flaps) as HTMLElement[]).forEach((el) =>
        this.overlayHost.appendChild(el),
      );
      this.container.appendChild(this.overlayHost);
    }

    // Three.js WebGL2 Renderer mit weichen Schatten
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setClearColor('#111b18', 1);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog('#111b18', 13, 24);

    this.camera = new THREE.PerspectiveCamera(34, 16 / 10, 0.1, 40);
    // Leicht geneigte Draufsicht auf den Schreibtisch
    this.camera.position.set(0, 8.6, 3.25);
    this.camera.lookAt(0, 0, -0.2);

    // Prozedurale Texturen (0 externe Bilddateien)
    const textures = createProceduralTextures();

    // === BELEUCHTUNG: Warme Schreibtischlampe von links oben ===
    const hemi = new THREE.HemisphereLight('#fff5e4', '#162520', 0.62);
    this.scene.add(hemi);

    this.lampLight = new THREE.SpotLight('#ffebd0', 48, 22, Math.PI * 0.34, 0.65, 1.35);
    this.lampLight.position.set(-4.2, 6.4, 2.2);
    this.lampLight.target.position.set(0.15, 0, -0.15);
    this.lampLight.castShadow = true;
    this.lampLight.shadow.mapSize.set(2048, 2048);
    this.lampLight.shadow.bias = -0.0004;
    this.lampLight.shadow.normalBias = 0.025;
    this.lampLight.shadow.radius = 4;
    this.scene.add(this.lampLight);
    this.scene.add(this.lampLight.target);

    const fillDir = new THREE.DirectionalLight('#d8e6f5', 0.42);
    fillDir.position.set(4.5, 5.2, -2.0);
    this.scene.add(fillDir);

    // === SCHREIBTISCHUNTERLAGE ===
    const { material: deskMat, uniforms: deskUniforms } = createDeskMaterial(
      textures.deskRoughness,
      textures.deskBump,
    );
    this.deskUniforms = deskUniforms;
    const deskMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 16), deskMat);
    deskMesh.rotation.x = -Math.PI / 2;
    deskMesh.position.y = 0;
    deskMesh.receiveShadow = true;
    this.scene.add(deskMesh);

    // === PAPIER-RIG (flach auf der Schreibtischunterlage) ===
    const paperRoot = new THREE.Group();
    paperRoot.rotation.x = -Math.PI / 2;
    paperRoot.position.set(0, 0.025, 0.25);
    this.scene.add(paperRoot);

    const mainW = 4.05;
    const mainH = 3.35;

    this.mainFlap = new PaperFlap({
      id: 'main',
      element: domNodes.mainSheet,
      width: mainW,
      height: mainH,
      hinge: 0,
      anchor: new THREE.Vector3(0, 0, 0),
      paperBump: textures.paperBump,
      paperRoughness: textures.paperRoughness,
      supportsTexElement: this.supportsNativeTexElement,
    });
    paperRoot.add(this.mainFlap.pivotGroup);

    const privacyFlap = new PaperFlap({
      id: 'privacy',
      element: domNodes.flaps.privacy,
      width: 2.15,
      height: 2.45,
      hinge: 1,
      anchor: new THREE.Vector3(-mainW / 2, 0.12, 0.014),
      paperBump: textures.paperBump,
      paperRoughness: textures.paperRoughness,
      supportsTexElement: this.supportsNativeTexElement,
    });

    const aiFlap = new PaperFlap({
      id: 'ai',
      element: domNodes.flaps.ai,
      width: 3.7,
      height: 1.24,
      hinge: 3,
      anchor: new THREE.Vector3(0, mainH / 2, 0.016),
      paperBump: textures.paperBump,
      paperRoughness: textures.paperRoughness,
      supportsTexElement: this.supportsNativeTexElement,
    });

    const gpsFlap = new PaperFlap({
      id: 'gps',
      element: domNodes.flaps.gps,
      width: 2.18,
      height: 1.56,
      hinge: 2,
      anchor: new THREE.Vector3(mainW / 2, mainH / 4 + 0.04, 0.015),
      paperBump: textures.paperBump,
      paperRoughness: textures.paperRoughness,
      supportsTexElement: this.supportsNativeTexElement,
    });

    const photoFlap = new PaperFlap({
      id: 'photo',
      element: domNodes.flaps.photo,
      width: 2.18,
      height: 1.56,
      hinge: 2,
      anchor: new THREE.Vector3(mainW / 2, -mainH / 4 - 0.04, 0.015),
      paperBump: textures.paperBump,
      paperRoughness: textures.paperRoughness,
      supportsTexElement: this.supportsNativeTexElement,
    });

    this.moduleFlaps = {
      privacy: privacyFlap,
      ai: aiFlap,
      gps: gpsFlap,
      photo: photoFlap,
    };

    this.allFlaps = [this.mainFlap, privacyFlap, aiFlap, gpsFlap, photoFlap];
    (Object.values(this.moduleFlaps) as PaperFlap[]).forEach((flap) =>
      paperRoot.add(flap.pivotGroup),
    );

    this.syncModules(initialState, true);

    this.container.addEventListener('pointermove', this.handlePointerMove);
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.container);
    this.resize();

    this.animate();
  }

  public syncModules(state: DemoState, immediate = false): void {
    (Object.keys(this.moduleFlaps) as ModuleId[]).forEach((mod) => {
      this.moduleFlaps[mod].setOpen(state.modules[mod], immediate);
    });
    this.markTexturesDirty();
  }

  public markTexturesDirty(): void {
    this.textureDirty = true;
    if (this.supportsNativeTexElement && typeof this.canvas.requestPaint === 'function') {
      this.canvas.requestPaint();
    }
  }

  private handleCanvasPaint = (): void => {
    this.textureDirty = true;
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const rect = this.container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.mouseUv.set(
      THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1),
      THREE.MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1),
    );
  };

  private resize(): void {
    const w = Math.max(320, this.container.clientWidth);
    const h = Math.max(320, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);

    this.camera.aspect = w / h;
    // Dynamische Kamera-Distanz, damit Hauptblatt + alle 4 ausgeklappten Laschen sauber im Bild liegen
    const requiredWidth = 9.4;
    const vFovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const distForWidth = requiredWidth / (2 * Math.tan(vFovRad / 2) * this.camera.aspect);
    const dist = Math.max(9.6, Math.min(14.5, distForWidth));
    this.camera.position.set(0, dist * 0.96, dist * 0.28);
    this.camera.lookAt(0, 0, -0.22);
    this.camera.updateProjectionMatrix();

    // Exakte CSS3D-Perspektive auf overlayHost synchronisieren
    const focalLength = (0.5 * h) / Math.tan(vFovRad / 2);
    this.overlayHost.style.perspective = `${focalLength.toFixed(1)}px`;
    this.textureDirty = true;
  }

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = window.requestAnimationFrame(this.animate);

    const dt = this.clock.getDelta();
    const elapsed = this.clock.getElapsedTime();

    // Sanftes Nachführen von Licht & Kamera-Parallaxe
    this.smoothPointer.lerp(this.pointerNdc, Math.min(1, dt * 6));
    this.lampLight.position.x = -4.2 + this.smoothPointer.x * 0.75;
    this.lampLight.position.z = 2.2 - this.smoothPointer.y * 0.55;

    this.raycaster.setFromCamera(this.smoothPointer, this.camera);
    const hitPoint = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.deskPlane, hitPoint)) {
      this.deskUniforms.uMouseWorld.value.set(hitPoint.x, hitPoint.z);
    }
    this.deskUniforms.uTime.value = elapsed;

    const vw = this.container.clientWidth || 880;
    const vh = this.container.clientHeight || 560;

    for (const flap of this.allFlaps) {
      flap.update(dt, elapsed, this.mouseUv);
      if (this.textureDirty && this.supportsNativeTexElement) {
        flap.uploadHtmlTexture(this.renderer);
      }
      flap.syncElementScreenTransform(this.camera, vw, vh, this.pixelsPerUnit);
    }
    this.textureDirty = false;

    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    this.disposed = true;
    window.cancelAnimationFrame(this.rafId);
    this.resizeObserver?.disconnect();
    this.container.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('paint', this.handleCanvasPaint);

    for (const flap of this.allFlaps) {
      flap.dispose();
    }
    this.renderer.dispose();
    this.canvas.remove();
    this.overlayHost.remove();
  }
}
