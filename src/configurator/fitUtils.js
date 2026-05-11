import * as THREE from 'three';

/**
 * Центрирует модель, ставит на пол (min.y = 0), масштабирует под fitHeight.
 *
 * ВАЖНО: трансформации применяются к root-группе ЦЕЛИКОМ, не к детям.
 * Это гарантирует что все части модели (кузов + колёса) двигаются вместе.
 *
 * @returns {THREE.Box3} финальный bbox в world-space
 */
export function centerFitAndGround(root, { fitHeight = 1.75, scaleMul = 1 }) {
  // 1. Сбросить трансформы чтобы bbox был в neutral позиции
  root.position.set(0, 0, 0);
  root.rotation.set(0, 0, 0);
  root.scale.set(1, 1, 1);
  root.updateMatrixWorld(true);

  // 2. Считаем bbox всей сцены
  const box = new THREE.Box3().setFromObject(root);
  if (box.isEmpty()) return box;

  const size   = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  // 3. Масштаб: fitHeight — целевой размер по максимальной оси
  const maxDim = Math.max(size.x, size.y, size.z, 1e-6);
  const fit    = (fitHeight * scaleMul) / maxDim;
  root.scale.setScalar(fit);

  // 4. После масштабирования пересчитываем bbox
  root.updateMatrixWorld(true);
  const box2  = new THREE.Box3().setFromObject(root);
  const ctr2  = new THREE.Vector3();
  box2.getCenter(ctr2);

  // 5. Центрируем по XZ, ставим на пол по Y
  root.position.x = -ctr2.x;
  root.position.z = -ctr2.z;
  root.position.y = -box2.min.y; // min.y → 0 = пол

  root.updateMatrixWorld(true);
  return new THREE.Box3().setFromObject(root);
}
