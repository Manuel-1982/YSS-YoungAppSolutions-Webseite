import * as THREE from 'three';

/**
 * Hinge-Typen:
 * 0 = Hauptblatt (sanftes Papier-Atmen & subtile Ecken-Wölbung)
 * 1 = Linke Lasche (Scharnier rechts bei uv.x = 1.0, klappt nach links auf)
 * 2 = Rechte Lasche (Scharnier links bei uv.x = 0.0, klappt nach rechts auf)
 * 3 = Obere Lasche (Scharnier unten bei uv.y = 0.0, klappt nach oben auf)
 */
export type HingeEdge = 0 | 1 | 2 | 3;

export interface PaperShaderUniforms {
  uFold: { value: number };
  uBend: { value: number };
  uHinge: { value: number };
  uMouseUv: { value: THREE.Vector2 };
  uTime: { value: number };
  uHasLiveTexture: { value: number };
}

const PAPER_DEFORM_VERTEX_CHUNK = `
uniform float uFold;
uniform float uBend;
uniform float uHinge;
uniform float uTime;

vec3 applyPaperDeformation(vec3 pos, vec2 uvCoord) {
  if (uHinge < 0.5) {
    // Hauptblatt: hauchzarte Papier-Wölbung an den Ecken für haptische Präsenz
    float edgeDist = length((uvCoord - 0.5) * 2.0);
    pos.z += smoothstep(0.6, 1.35, edgeDist) * 0.018;
    return pos;
  }

  // Distanz von der Falzkante (0 am Scharnier, 1 an der freien Außenkante)
  float d = 0.0;
  if (uHinge < 1.5) {
    // Linke Lasche: Scharnier bei uv.x = 1.0
    d = 1.0 - uvCoord.x;
  } else if (uHinge < 2.5) {
    // Rechte Lasche: Scharnier bei uv.x = 0.0
    d = uvCoord.x;
  } else {
    // Obere Lasche: Scharnier bei uv.y = 0.0
    d = uvCoord.y;
  }

  // Elastische Bogen-Verformung beim Aufklappen (kein starres Scharnier)
  float elasticArch = sin(d * 3.14159265) * uBend * 0.34;
  float tipLag = (d * d) * uBend * 0.22;
  // Subtile natürliche Papier-Wölbung im geöffneten Zustand
  float restingLift = (d * d) * 0.14 * uFold + sin(d * 3.14159265) * 0.045 * uFold;
  // Leichte Quer-Biegung entlang der freien Kante
  float crossCoord = (uHinge > 2.5) ? uvCoord.x : uvCoord.y;
  float cornerCurl = pow(abs(crossCoord - 0.5) * 2.0, 2.0) * d * 0.04 * uFold;

  pos.z += elasticArch + tipLag + restingLift + cornerCurl;
  return pos;
}
`;

/**
 * Erzeugt ein MeshStandardMaterial inkl. passendem customDepthMaterial,
 * sodass die elastische Vertex-Verformung auch im Echtzeit-Schattenwurf korrekt abgebildet wird.
 */
export function createPaperMaterials(options: {
  hinge: HingeEdge;
  map: THREE.Texture | null;
  paperBump: THREE.CanvasTexture;
  paperRoughness: THREE.CanvasTexture;
}): {
  material: THREE.MeshStandardMaterial;
  depthMaterial: THREE.MeshDepthMaterial;
  uniforms: PaperShaderUniforms;
} {
  const uniforms: PaperShaderUniforms = {
    uFold: { value: options.hinge === 0 ? 1 : 0 },
    uBend: { value: 0 },
    uHinge: { value: options.hinge },
    uMouseUv: { value: new THREE.Vector2(0.5, 0.5) },
    uTime: { value: 0 },
    uHasLiveTexture: { value: options.map ? 1 : 0 },
  };

  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#faf6ee'),
    map: options.map,
    roughness: 0.84,
    metalness: 0.01,
    bumpMap: options.paperBump,
    bumpScale: 0.008,
    roughnessMap: options.paperRoughness,
    side: THREE.DoubleSide,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uFold = uniforms.uFold;
    shader.uniforms.uBend = uniforms.uBend;
    shader.uniforms.uHinge = uniforms.uHinge;
    shader.uniforms.uMouseUv = uniforms.uMouseUv;
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uHasLiveTexture = uniforms.uHasLiveTexture;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec2 vPaperUv;
        varying float vPaperCrease;
        ${PAPER_DEFORM_VERTEX_CHUNK}`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vPaperUv = uv;
        transformed = applyPaperDeformation(transformed, uv);
        float cDist = (uHinge < 0.5) ? 1.0 : ((uHinge < 1.5) ? (1.0 - uv.x) : ((uHinge < 2.5) ? uv.x : uv.y));
        vPaperCrease = smoothstep(0.0, 0.14, cDist);`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec2 uMouseUv;
        uniform float uHasLiveTexture;
        varying vec2 vPaperUv;
        varying float vPaperCrease;

        float paperHash(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }

        float paperFiber(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(paperHash(i), paperHash(i + vec2(1.0, 0.0)), f.x),
            mix(paperHash(i + vec2(0.0, 1.0)), paperHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }`,
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        // Feine Naturpapier-Faserstruktur + warme Lichtreaktion auf Mausbewegung
        float grain = paperFiber(vPaperUv * 95.0) * 0.65 + paperFiber(vPaperUv * 240.0) * 0.35;
        vec3 warmPaper = vec3(0.972, 0.955, 0.922);
        if (uHasLiveTexture < 0.5) {
          diffuseColor.rgb = warmPaper;
        } else {
          // Subtile Naturpapier-Tönung über der gerenderten HTML-Textur
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * warmPaper, 0.35);
        }
        diffuseColor.rgb += (grain - 0.5) * 0.022;

        // Dezenter Falz-Schatten direkt an der Knickkante der Lasche
        float creaseShadow = mix(0.90, 1.0, vPaperCrease);
        diffuseColor.rgb *= creaseShadow;

        // Subtile warme Lampenlicht-Reaktion auf Mausposition
        float mouseSheen = smoothstep(0.55, 0.0, length(vPaperUv - uMouseUv));
        diffuseColor.rgb += vec3(0.032, 0.025, 0.012) * mouseSheen;`,
      );
  };

  material.customProgramCacheKey = () => `wedoist-paper-mat-${options.hinge}`;

  // Custom Depth Material für echte gebogene 3D-Schatten auf Hauptblatt & Schreibtisch
  const depthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    side: THREE.DoubleSide,
  });

  depthMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uFold = uniforms.uFold;
    shader.uniforms.uBend = uniforms.uBend;
    shader.uniforms.uHinge = uniforms.uHinge;
    shader.uniforms.uTime = uniforms.uTime;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        ${PAPER_DEFORM_VERTEX_CHUNK}`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        transformed = applyPaperDeformation(transformed, uv);`,
      );
  };

  depthMaterial.customProgramCacheKey = () => `wedoist-paper-depth-${options.hinge}`;

  return { material, depthMaterial, uniforms };
}
