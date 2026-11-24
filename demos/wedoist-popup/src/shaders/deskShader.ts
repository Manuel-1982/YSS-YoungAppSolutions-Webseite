import * as THREE from 'three';

export interface DeskUniforms {
  uMouseWorld: { value: THREE.Vector2 };
  uTime: { value: number };
}

/**
 * Erzeugt ein prozedurales, mattes Schreibtischunterlagen-Material
 * (Anthrazit / Tiefgrün mit feiner Körnung und warmem Lampenlichtkegel von links oben).
 */
export function createDeskMaterial(
  roughnessMap: THREE.CanvasTexture,
  bumpMap: THREE.CanvasTexture,
): { material: THREE.MeshStandardMaterial; uniforms: DeskUniforms } {
  const uniforms: DeskUniforms = {
    uMouseWorld: { value: new THREE.Vector2(0, 0) },
    uTime: { value: 0 },
  };

  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#192723'),
    roughness: 0.92,
    metalness: 0.04,
    roughnessMap,
    bumpMap,
    bumpScale: 0.015,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uMouseWorld = uniforms.uMouseWorld;
    shader.uniforms.uTime = uniforms.uTime;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec2 vDeskWorldPos;`,
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 deskWp = modelMatrix * vec4(transformed, 1.0);
        vDeskWorldPos = deskWp.xz;`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec2 uMouseWorld;
        uniform float uTime;
        varying vec2 vDeskWorldPos;

        float deskHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float deskNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = deskHash(i);
          float b = deskHash(i + vec2(1.0, 0.0));
          float c = deskHash(i + vec2(0.0, 1.0));
          float d = deskHash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float fineGrain = deskNoise(vDeskWorldPos * 38.0) * 0.55 + deskNoise(vDeskWorldPos * 110.0) * 0.45;
        vec3 baseAnthracite = vec3(0.085, 0.132, 0.118);
        vec3 deepGreenTint = vec3(0.112, 0.175, 0.148);
        float lampGrad = smoothstep(7.5, 0.0, length(vDeskWorldPos - vec2(-2.4, -1.8)));
        float mouseGlow = smoothstep(3.2, 0.0, length(vDeskWorldPos - uMouseWorld)) * 0.08;
        vec3 matColor = mix(baseAnthracite, deepGreenTint, lampGrad * 0.75 + 0.15);
        matColor += (fineGrain - 0.5) * 0.022;
        matColor += vec3(0.18, 0.14, 0.08) * (lampGrad * 0.22 + mouseGlow);
        diffuseColor.rgb = matColor;`,
      );
  };

  material.customProgramCacheKey = () => 'wedoist-desk-mat-v1';

  return { material, uniforms };
}
