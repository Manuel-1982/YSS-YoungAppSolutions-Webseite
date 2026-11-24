import * as THREE from 'three';
import {
  createPaperMaterials,
  type HingeEdge,
  type PaperShaderUniforms,
} from '../shaders/paperShader';

export interface WebGL2HtmlInCanvasContext extends WebGL2RenderingContext {
  texElementImage2D?: (
    target: number,
    level: number,
    internalformat: number,
    format: number,
    type: number,
    element: Element,
  ) => void;
}

export interface PaperFlapConfig {
  id: string;
  element: HTMLElement;
  width: number;
  height: number;
  hinge: HingeEdge;
  /** Weltposition des Scharnier-Ankers (oder Zentrum für das Hauptblatt) */
  anchor: THREE.Vector3;
  paperBump: THREE.CanvasTexture;
  paperRoughness: THREE.CanvasTexture;
  supportsTexElement: boolean;
}

/**
 * Repräsentiert ein physisches Blatt Naturpapier (Hauptblatt oder elastische Pop-up-Lasche)
 * mit fein unterteilter PlaneGeometry, gedämpfter Federphysik, dynamischem Schattenwurf
 * und Live-Synchronisation für HTML-in-Canvas (gl.texElementImage2D) + Pointer-Matrix.
 */
export class PaperFlap {
  public readonly id: string;
  public readonly element: HTMLElement;
  public readonly pivotGroup: THREE.Group;
  public readonly mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;
  public readonly uniforms: PaperShaderUniforms;
  public readonly width: number;
  public readonly height: number;
  public readonly hinge: HingeEdge;

  private targetFold: number;
  private currentFold: number;
  private velocity = 0;
  private liveTexture: THREE.Texture | null = null;
  private readonly supportsTexElement: boolean;

  constructor(config: PaperFlapConfig) {
    this.id = config.id;
    this.element = config.element;
    this.width = config.width;
    this.height = config.height;
    this.hinge = config.hinge;
    this.supportsTexElement = config.supportsTexElement;

    this.targetFold = config.hinge === 0 ? 1 : 0;
    this.currentFold = this.targetFold;

    this.pivotGroup = new THREE.Group();
    this.pivotGroup.position.copy(config.anchor);

    // Fein unterteilte PlaneGeometry für organische, elastische Biege-Verformung
    const segX = config.hinge === 0 ? 18 : 40;
    const segY = config.hinge === 0 ? 18 : 26;
    const geometry = new THREE.PlaneGeometry(config.width, config.height, segX, segY);

    // Geometrie so verschieben, dass die Falzkante exakt auf der Pivot-Achse liegt
    if (config.hinge === 1) {
      // Linke Lasche: Scharnier rechts -> nach links verschieben
      geometry.translate(-config.width / 2, 0, 0);
    } else if (config.hinge === 2) {
      // Rechte Lasche: Scharnier links -> nach rechts verschieben
      geometry.translate(config.width / 2, 0, 0);
    } else if (config.hinge === 3) {
      // Obere Lasche: Scharnier unten -> nach oben verschieben
      geometry.translate(0, config.height / 2, 0);
    }

    if (this.supportsTexElement) {
      const tex = new THREE.Texture();
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.colorSpace = THREE.SRGBColorSpace;
      this.liveTexture = tex;
    }

    const { material, depthMaterial, uniforms } = createPaperMaterials({
      hinge: config.hinge,
      map: this.liveTexture,
      paperBump: config.paperBump,
      paperRoughness: config.paperRoughness,
    });

    this.uniforms = uniforms;
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.customDepthMaterial = depthMaterial;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;

    this.pivotGroup.add(this.mesh);
    this.applyFoldTransform();
  }

  public setOpen(isOpen: boolean, immediate = false): void {
    this.targetFold = isOpen ? 1 : 0;
    if (immediate) {
      this.currentFold = this.targetFold;
      this.velocity = 0;
      this.mesh.visible = this.hinge === 0 || this.currentFold > 0.015;
      this.uniforms.uFold.value = this.currentFold;
      this.uniforms.uBend.value = 0;
      this.applyFoldTransform();
    }
  }

  public isOpen(): boolean {
    return this.targetFold > 0.5;
  }

  public getCurrentFold(): number {
    return this.currentFold;
  }

  /**
   * Aktualisiert die gedämpfte Feder-Animation & elastische Papierbiegung.
   */
  public update(dt: number, elapsed: number, mouseUv: THREE.Vector2): void {
    const safeDt = Math.min(dt, 0.045);

    if (this.hinge !== 0) {
      // Snappige gedämpfte Feder für elastisches Aufklappen mit leichtem Nachschwingen
      const stiffness = 115;
      const damping = 13.5;
      const force = (this.targetFold - this.currentFold) * stiffness;
      this.velocity += force * safeDt;
      this.velocity *= Math.exp(-damping * safeDt);
      this.currentFold += this.velocity * safeDt;

      // Im geschlossenen Zustand sauber ausblenden, um Z-Fighting zu vermeiden
      const visible = this.currentFold > 0.015 || this.targetFold > 0.5;
      this.mesh.visible = visible;
    }

    this.uniforms.uFold.value = Math.max(0, Math.min(1.15, this.currentFold));
    // Biege-Amplitude direkt gekoppelt an Bewegungsgeschwindigkeit (elastisches Durchbiegen)
    const bend = THREE.MathUtils.clamp(-this.velocity * 0.22, -0.5, 0.5);
    this.uniforms.uBend.value = bend;
    this.uniforms.uTime.value = elapsed;
    this.uniforms.uMouseUv.value.copy(mouseUv);

    this.applyFoldTransform();
  }

  private applyFoldTransform(): void {
    const f = this.currentFold;
    // Geschlossen: 168° über das Hauptblatt geklappt; Geöffnet: sanft ~8° angehoben auf dem Schreibtisch
    const closedAngle = Math.PI * 0.93;
    const openAngle = 0.14;
    const angle = THREE.MathUtils.lerp(closedAngle, openAngle, THREE.MathUtils.clamp(f, 0, 1.08));

    if (this.hinge === 1) {
      // Linke Lasche klappt um Y-Achse nach links auf
      this.pivotGroup.rotation.set(0, angle, 0);
    } else if (this.hinge === 2) {
      // Rechte Lasche klappt um Y-Achse nach rechts auf
      this.pivotGroup.rotation.set(0, -angle, 0);
    } else if (this.hinge === 3) {
      // Obere Lasche klappt um X-Achse nach oben auf
      this.pivotGroup.rotation.set(angle, 0, 0);
    }
  }

  /**
   * Lädt das echte DOM-Element per gl.texElementImage2D (Chrome/Edge 157+)
   * als scharfe Live-Textur auf das 3D-Papier-Mesh.
   */
  public uploadHtmlTexture(renderer: THREE.WebGLRenderer): boolean {
    if (!this.supportsTexElement || !this.liveTexture || !this.mesh.visible) {
      return false;
    }
    const gl = renderer.getContext() as WebGL2HtmlInCanvasContext;
    if (typeof gl.texElementImage2D !== 'function') {
      return false;
    }

    const props = renderer.properties.get(this.liveTexture) as {
      __webglTexture?: WebGLTexture;
    };
    if (!props.__webglTexture) {
      // Initialen Textur-Upload durch Three.js anstoßen
      renderer.initTexture(this.liveTexture);
    }
    const webglTex = (
      renderer.properties.get(this.liveTexture) as { __webglTexture?: WebGLTexture }
    ).__webglTexture;
    if (!webglTex) return false;

    try {
      gl.bindTexture(gl.TEXTURE_2D, webglTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texElementImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        this.element,
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.uniforms.uHasLiveTexture.value = 1;
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Synchronisiert die exakte 3D-CSS-Projektion (CSS3DRenderer-Matrix) für das DOM-Element,
   * damit Klicks, Texteingaben und Hit-Testing deckungsgleich auf den gekippten/aufgeklappten
   * Three.js-Papierflächen liegen.
   */
  public syncElementScreenTransform(
    camera: THREE.PerspectiveCamera,
    viewportWidth: number,
    viewportHeight: number,
    pixelsPerUnit: number,
  ): void {
    const el = this.element;
    const isVisible = this.hinge === 0 || this.currentFold > 0.18;
    el.style.pointerEvents = isVisible ? 'auto' : 'none';

    if (!isVisible) {
      el.style.opacity = '0';
      return;
    }

    const localCenter = new THREE.Vector3(0, 0, 0);
    if (this.hinge === 1) localCenter.x = -this.width / 2;
    else if (this.hinge === 2) localCenter.x = this.width / 2;
    else if (this.hinge === 3) localCenter.y = this.height / 2;

    this.pivotGroup.updateWorldMatrix(true, false);

    // Welt-Matrix des Papier-Zentrums in Kamera-Raum überführen
    const centerWorldMatrix = this.pivotGroup.matrixWorld
      .clone()
      .multiply(new THREE.Matrix4().makeTranslation(localCenter.x, localCenter.y, localCenter.z));

    const viewMatrix = camera.matrixWorldInverse;
    const mv = viewMatrix.clone().multiply(centerWorldMatrix);

    // Exakte CSS3D-Perspektivbrennweite aus Kamera-FOV
    const fovRad = THREE.MathUtils.degToRad(camera.fov);
    const focalLength = (0.5 * viewportHeight) / Math.tan(fovRad / 2);

    // World-Units -> CSS-Pixel skalieren (Y und Z für CSS-Koordinaten anpassen)
    const e = mv.elements;
    const invS = 1 / pixelsPerUnit;

    const m = [
      e[0] * invS, -e[1] * invS, e[2] * invS, e[3] * invS,
      -e[4] * invS, e[5] * invS, -e[6] * invS, -e[7] * invS,
      e[8] * invS, -e[9] * invS, e[10] * invS, e[11] * invS,
      e[12] * pixelsPerUnit, -e[13] * pixelsPerUnit, e[14] * pixelsPerUnit, e[15],
    ];

    // Wait: CSS3DRenderer expects uniform unit scaling in camera space:
    const cssMat = [
      e[0], -e[1], e[2], 0,
      -e[4], e[5], -e[6], 0,
      e[8], -e[9], e[10], 0,
      e[12] * pixelsPerUnit, -e[13] * pixelsPerUnit, e[14] * pixelsPerUnit + focalLength, 1,
    ];
    void m;

    const matrix3d = `matrix3d(${cssMat.map((v) => (Math.abs(v) < 1e-6 ? 0 : Number(v.toFixed(5)))).join(',')})`;
    const opacity = this.hinge === 0 ? 1 : THREE.MathUtils.clamp((this.currentFold - 0.18) * 1.4, 0, 1);

    el.style.width = `${Math.round(this.width * pixelsPerUnit)}px`;
    el.style.height = `${Math.round(this.height * pixelsPerUnit)}px`;
    el.style.opacity = this.supportsTexElement ? '0.001' : opacity.toFixed(3);
    el.style.transform = `translate(-50%, -50%) translate3d(${(viewportWidth / 2).toFixed(1)}px, ${(viewportHeight / 2).toFixed(1)}px, 0) ${matrix3d}`;
  }

  public dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    if (this.mesh.customDepthMaterial) {
      this.mesh.customDepthMaterial.dispose();
    }
    this.liveTexture?.dispose();
  }
}
