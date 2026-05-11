import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WHEEL_TIER_MULT } from './wheelLogic';

/**
 * Дизайн дисков по комплектации.
 *
 * ИЗМЕНЕНИЕ ДИСКОВ: Настройте параметры в TIER_DESIGNS ниже.
 * spokes — количество спиц, rimR — радиус обода, hubR — радиус ступицы.
 */
const TIER_DESIGNS = {
  base: {
    spokes: 5,
    spokeWidth: 0.018,
    rimR: 0.195,
    hubR: 0.062,
    metalness: 0.82,
    roughness: 0.22,
    color: '#b8b4ac',
    name: '5-spoke base',
  },
  sport: {
    spokes: 10,
    spokeWidth: 0.013,
    rimR: 0.208,
    hubR: 0.055,
    metalness: 0.92,
    roughness: 0.10,
    color: '#d0ccc4',
    name: '10-spoke sport',
  },
  premium: {
    spokes: 20,
    spokeWidth: 0.009,
    rimR: 0.225,
    hubR: 0.052,
    metalness: 0.98,
    roughness: 0.05,
    color: '#ece8e0',
    name: 'multi-spoke premium',
  },
};

/**
 * Одно колесо с процедурно сгенерированными спицами.
 * Дизайн меняется по tier — Base / Sport / Premium имеют разные спицы.
 */
function WheelUnit({ position, tier }) {
  const root = useRef();
  const scaleSm = useRef(WHEEL_TIER_MULT[tier] ?? 1);
  const design = TIER_DESIGNS[tier] ?? TIER_DESIGNS.base;

  const [rimMat, tireMat, spokeMat, hubMat] = useMemo(() => {
    const rim = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(design.color),
      metalness: design.metalness,
      roughness: design.roughness,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.5,
    });
    const tire = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0e0e10'),
      metalness: 0.08,
      roughness: 0.90,
    });
    const spoke = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(design.color),
      metalness: design.metalness,
      roughness: design.roughness + 0.05,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
    });
    const hub = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#222222'),
      metalness: 0.6,
      roughness: 0.35,
      clearcoat: 0.5,
    });
    return [rim, tire, spoke, hub];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tier]);

  // Анимация масштаба при смене tier
  useFrame((_, delta) => {
    if (!root.current) return;
    const target = WHEEL_TIER_MULT[tier] ?? 1;
    scaleSm.current += (target - scaleSm.current) * Math.min(1, delta * 9);
    root.current.scale.setScalar(scaleSm.current);
  });

  const { spokes, spokeWidth, rimR, hubR } = design;
  const tireThickness = 0.068;
  const depth = 0.055;

  return (
    <group ref={root} position={position}>
      {/* Шина */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={tireMat}>
        <torusGeometry args={[rimR, tireThickness, 14, 48]} />
      </mesh>

      {/* Внешнее кольцо обода */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={rimMat}>
        <torusGeometry args={[rimR * 0.86, 0.012, 10, 40]} />
      </mesh>

      {/* Внутреннее кольцо */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={rimMat}>
        <torusGeometry args={[rimR * 0.72, 0.008, 8, 36]} />
      </mesh>

      {/* Спицы */}
      {Array.from({ length: spokes }).map((_, i) => {
        const angle = (i / spokes) * Math.PI * 2;
        const spokeLen = rimR * 0.72 - hubR;
        const midR = hubR + spokeLen / 2;
        return (
          <mesh
            key={i}
            rotation={[Math.PI / 2, angle, 0]}
            position={[
              Math.sin(angle) * midR,
              Math.cos(angle) * midR,
              0,
            ]}
            material={spokeMat}
          >
            <boxGeometry args={[spokeWidth, spokeLen, depth]} />
          </mesh>
        );
      })}

      {/* Центральная ступица */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={hubMat}>
        <cylinderGeometry args={[hubR, hubR, depth + 0.01, 24]} />
      </mesh>

      {/* Центральный болт KM */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, depth / 2 + 0.005]} material={rimMat}>
        <cylinderGeometry args={[hubR * 0.35, hubR * 0.35, 0.018, 6]} />
      </mesh>
    </group>
  );
}

/**
 * Процедурные диски — используются если в GLB нет родных колёс.
 * При смене tier диски плавно меняют дизайн и размер.
 */
export function ProceduralWheels({ positions, tier }) {
  return (
    <group>
      {positions.map((pos, i) => (
        <WheelUnit key={i} position={pos} tier={tier} />
      ))}
    </group>
  );
}
