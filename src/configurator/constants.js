/**
 * KM Motors Configurator — Constants
 */

/** Cinematic camera presets */
export const CAMERA_PRESETS = {
  front: { position: [0,    1.05,  4.2],  target: [0, 0.35, 0] },
  side:  { position: [4.4,  1.0,   0.1],  target: [0, 0.35, 0] },
  rear:  { position: [0,    1.0,  -4.3],  target: [0, 0.35, 0] },
  top:   { position: [0.1,  6.8,   0.3],  target: [0, 0,    0] },
};

/**
 * GLB модели (Khronos Sample Assets — надёжный CDN, CORS ok).
 *
 * ЗАМЕНА МОДЕЛЕЙ: Поменяйте URL ниже на свои GLB/GLTF.
 * Рекомендуемые источники: sketchfab.com (free), poly.pizza, market.pmnd.rs
 */
export const GLB = {
  /** Компактный седан — KM Adal, KM S5, KM Maya, KM Fidèle */
  sedan:
    'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/ToyCar/glTF-Binary/ToyCar.glb',
  /** SUV / кроссовер — KM Jaqin */
  suv:
    'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb',
  /** Суперкар — KM Prime La Vedette */
  supercar:
    'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/CarConcept/glTF-Binary/CarConcept.glb',
  /** Универсальный fallback */
  fallback:
    'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/ToyCar/glTF-Binary/ToyCar.glb',
  // Legacy aliases
  toyCar:
    'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/ToyCar/glTF-Binary/ToyCar.glb',
  suvTruck:
    'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb',
  carConcept:
    'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/CarConcept/glTF-Binary/CarConcept.glb',
};

/** Настройки производительности */
export const PERF = {
  maxDPR: 2,
  shadowMapSize: 1024,
};

/** @deprecated используйте GLB.sedan */
export const DEFAULT_GLB = GLB.sedan;
