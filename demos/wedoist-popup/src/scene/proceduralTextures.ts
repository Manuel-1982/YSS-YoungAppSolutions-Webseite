import * as THREE from 'three';

function createNoiseCanvas(
  size: number,
  contrast: number,
  fiberStreaks: boolean,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const img = ctx.createImageData(size, size);
  const data = img.data;

  // Deterministischer PRNG für saubere, reproduzierbare Textur
  let seed = fiberStreaks ? 1337 : 9001;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < data.length; i += 4) {
    const v = 128 + (rand() - 0.5) * contrast;
    const clamped = Math.max(0, Math.min(255, Math.round(v)));
    data[i] = clamped;
    data[i + 1] = clamped;
    data[i + 2] = clamped;
    data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  if (fiberStreaks) {
    ctx.strokeStyle = 'rgba(110, 96, 78, 0.08)';
    ctx.lineWidth = 1;
    for (let s = 0; s < 140; s++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 8 + rand() * 24;
      const ang = rand() * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
  }

  return canvas;
}

export interface ProceduralTexturePack {
  deskBump: THREE.CanvasTexture;
  deskRoughness: THREE.CanvasTexture;
  paperBump: THREE.CanvasTexture;
  paperRoughness: THREE.CanvasTexture;
}

export function createProceduralTextures(): ProceduralTexturePack {
  const deskCanvas = createNoiseCanvas(256, 42, false);
  const paperCanvas = createNoiseCanvas(256, 30, true);

  const configure = (canvas: HTMLCanvasElement, repeatX: number, repeatY: number) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.needsUpdate = true;
    return tex;
  };

  return {
    deskBump: configure(deskCanvas, 8, 6),
    deskRoughness: configure(deskCanvas, 8, 6),
    paperBump: configure(paperCanvas, 2, 2),
    paperRoughness: configure(paperCanvas, 2, 2),
  };
}

/**
 * Rendert prozedurale Körnung auf ein Hintergrund-Canvas für den CSS-3D-Fallback,
 * sodass beide Modi exakt dieselbe matte Schreibtisch-Ästhetik teilen.
 */
export function paintProceduralDeskCanvas(canvas: HTMLCanvasElement): void {
  const width = 512;
  const height = 384;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createRadialGradient(
    width * 0.2,
    height * 0.16,
    20,
    width * 0.5,
    height * 0.5,
    width * 0.85,
  );
  grad.addColorStop(0, '#223630');
  grad.addColorStop(0.45, '#172521');
  grad.addColorStop(1, '#0f1816');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  const img = ctx.getImageData(0, 0, width, height);
  const d = img.data;
  let seed = 4242;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    const n = ((seed / 4294967296) - 0.5) * 14;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
}
