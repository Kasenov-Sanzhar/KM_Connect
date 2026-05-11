import * as THREE from 'three';

/**
 * Regex для поиска wheel-мешей по имени.
 * ToyCar.glb: "Wheel_Front_L", "Wheel_Back_R" и т.д.
 * CesiumMilkTruck.glb: нет отдельных wheel-мешей → процедурные
 * CarConcept.glb: "wheel", "tire" и т.д.
 */
const WHEEL_NAME = /wheel|tire|tyre|rim|reifen|jante/i;

/** Множители размера дисков по комплектации (1 = исходная геометрия). */
export const WHEEL_TIER_MULT = {
  base:    0.94,
  sport:   1.00,
  premium: 1.10,
};

/** Собирает все wheel-меши из иерархии GLB. */
export function collectWheelMeshes(root) {
  const list = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    // Проверяем имя самого меша И его родителей
    const name = o.name || '';
    const parentName = o.parent?.name || '';
    if (WHEEL_NAME.test(name) || WHEEL_NAME.test(parentName)) {
      list.push(o);
    }
  });
  return list;
}

/** Кэшируем исходные scale чтобы потом правильно интерполировать. */
export function cacheWheelBaseScales(meshes) {
  meshes.forEach((m) => {
    if (!m.userData._wheelBaseScale) {
      m.userData._wheelBaseScale = m.scale.clone();
    }
  });
}

/** Применяем множитель tier к кэшированному base scale. */
export function setWheelTierMultiplier(meshes, mult) {
  meshes.forEach((m) => {
    const b = m.userData._wheelBaseScale;
    if (!b) return;
    m.scale.copy(b).multiplyScalar(mult);
  });
}

/**
 * Вычисляет позиции для ProceduralWheels в локальном пространстве root.
 *
 * ВАЖНО: вызывать ПОСЛЕ centerFitAndGround, передавать bbox уже
 * отфиненного root (в world-space). Позиции возвращаются в
 * локальном пространстве root (с учётом его position/scale).
 *
 * @param {THREE.Box3} worldBox — bbox root в world-space после fit
 * @param {THREE.Object3D} root — сам root объект
 */
export function wheelPositionsFromBBox(worldBox, root) {
  const size = new THREE.Vector3();
  worldBox.getSize(size);

  // Пропорции: ширина = 38% от X, глубина = 36% от Z, высота = 12% от Y
  const halfW = size.x * 0.38;
  const halfD = size.z * 0.36;
  const wheelY = size.y * 0.12; // немного выше пола — центр колеса

  // Позиции в world-space
  const worldPositions = [
    new THREE.Vector3(-halfW, wheelY, +halfD), // FL
    new THREE.Vector3(+halfW, wheelY, +halfD), // FR
    new THREE.Vector3(-halfW, wheelY, -halfD), // RL
    new THREE.Vector3(+halfW, wheelY, -halfD), // RR
  ];

  // Конвертируем world → local относительно root
  const rootMatInv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  return worldPositions.map((wp) => {
    const lp = wp.clone().applyMatrix4(rootMatInv);
    return lp;
  });
}
