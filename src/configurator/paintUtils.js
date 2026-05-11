import * as THREE from 'three';

/**
 * Паттерны имён мешей/материалов, которые НЕ перекрашиваем.
 * Список покрывает: стекло, хром, оптику, резину, тормоза, салон.
 */
const SKIP_NAME =
  /glass|window|windshield|windscreen|wiper|mirror_glass|light|lamp|lens|chrome|rim|wheel|tire|tyre|brake|caliper|interior|seat|dash|carpet|trim|rubber/i;

/**
 * Конвертируем MeshStandardMaterial → MeshPhysicalMaterial если нужно.
 * Возвращает null если материал нельзя конвертировать (Basic, etc.).
 */
function toPhysical(mat) {
  if (mat instanceof THREE.MeshPhysicalMaterial) return mat;
  if (mat instanceof THREE.MeshStandardMaterial) {
    const p = new THREE.MeshPhysicalMaterial();
    p.copy(mat);
    return p;
  }
  return null;
}

/**
 * Пресеты покраски кузова по типу finish.
 *
 * ИЗМЕНЕНИЕ ПОКРАСКИ: добавьте новый ключ в этот объект
 * и передайте его как finish через ConfiguratorPage.
 */
const PAINT_PRESETS = {
  metallic: {
    metalness: 0.85,
    roughness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.18,
    sheen: 0,
    envMapIntensity: 1.4,
  },
  gloss: {
    metalness: 0.35,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    sheen: 0,
    envMapIntensity: 1.2,
  },
  matte: {
    metalness: 0.05,
    roughness: 0.78,
    clearcoat: 0.12,
    clearcoatRoughness: 0.55,
    sheen: 0,
    envMapIntensity: 0.55,
  },
  satin: {
    metalness: 0.2,
    roughness: 0.42,
    clearcoat: 0.65,
    clearcoatRoughness: 0.32,
    sheen: 0,
    envMapIntensity: 0.9,
  },
};

/**
 * Применяет автомобильную покраску к кузову GLB-модели.
 *
 * @param {THREE.Object3D} root — корневой объект модели
 * @param {string} hex         — HEX цвет кузова (#RRGGBB)
 * @param {'metallic'|'gloss'|'matte'|'satin'} finish — тип покрытия
 */
export function applyCarPaint(root, hex, finish) {
  const color = new THREE.Color(hex);
  const preset = PAINT_PRESETS[finish] ?? PAINT_PRESETS.metallic;

  root.traverse((obj) => {
    if (!obj.isMesh) return;

    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];

    const next = mats.map((m) => {
      if (!m) return m;

      // Пропускаем прозрачные (стёкла)
      if (m.transparent && m.opacity < 0.92) return m;

      // Пропускаем по имени материала или меша
      const matName = (m.name || '').toLowerCase();
      const meshName = (obj.name || '').toLowerCase();
      if (SKIP_NAME.test(matName) || SKIP_NAME.test(meshName)) return m;

      const mat = toPhysical(m);
      if (!mat) return m;

      mat.color.copy(color);
      mat.metalness              = preset.metalness;
      mat.roughness              = preset.roughness;
      mat.clearcoat              = preset.clearcoat;
      mat.clearcoatRoughness     = preset.clearcoatRoughness;
      mat.envMapIntensity        = preset.envMapIntensity;
      mat.needsUpdate            = true;

      return mat;
    });

    obj.material = Array.isArray(obj.material) ? next : next[0];
  });
}
