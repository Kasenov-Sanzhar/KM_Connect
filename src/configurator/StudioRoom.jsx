import { useMemo } from 'react';
import * as THREE from 'three';

/**
 * KM Premium Detailing Studio — luxury garage atmosphere.
 *
 * Архитектура сцены:
 *   - Пол: MeshPhysicalMaterial, высокий clearcoat → зеркальные отражения
 *   - Стены: тёмные, слегка металлизированные плоскости
 *   - Потолочные неон-полосы: emissive meshes (синий, фиолетовый, gold)
 *   - Акцентные вертикальные полосы KM (gold #C8A96E)
 *   - Логотип-подиум под машиной (тёмная плита)
 *   - Разделительные линии пола
 *
 * ИЗМЕНЕНИЕ ОСВЕЩЕНИЯ: см. DetailingStudio.jsx — там все источники света.
 * ИЗМЕНЕНИЕ ЦВЕТОВ НЕОНА: измените emissive у neonBlue / neonViolet / neonGold ниже.
 */
export function StudioRoom() {
  // ── Материалы ────────────────────────────────────────────────────
  const floorMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#080810'),
        metalness: 0.55,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 1,
        envMapIntensity: 1.4,
      }),
    []
  );

  const wallMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0a0a0e'),
        metalness: 0.08,
        roughness: 0.95,
      }),
    []
  );

  const ceilingMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#060608'),
        metalness: 0,
        roughness: 1,
      }),
    []
  );

  // Светящиеся неоновые полосы
  const neonBlue = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0a1a3a'),
        emissive: new THREE.Color('#4488ff'),
        emissiveIntensity: 3.5,
        metalness: 0,
        roughness: 1,
      }),
    []
  );

  const neonViolet = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#1a0a28'),
        emissive: new THREE.Color('#9966ff'),
        emissiveIntensity: 2.8,
        metalness: 0,
        roughness: 1,
      }),
    []
  );

  const neonGold = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#2a1e08'),
        emissive: new THREE.Color('#C8A96E'),
        emissiveIntensity: 1.8,
        metalness: 0,
        roughness: 1,
      }),
    []
  );

  const neonCyan = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#041818'),
        emissive: new THREE.Color('#22ddcc'),
        emissiveIntensity: 2.2,
        metalness: 0,
        roughness: 1,
      }),
    []
  );

  // Тёмная акцентная плитка-подиум под машиной
  const podiumMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#0d0d14'),
        metalness: 0.6,
        roughness: 0.18,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
      }),
    []
  );

  // Разделительные линии пола (gold accent)
  const lineMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#C8A96E'),
        emissive: new THREE.Color('#503d1c'),
        emissiveIntensity: 0.5,
        metalness: 0.3,
        roughness: 0.75,
      }),
    []
  );

  // Металлические панели на стенах
  const panelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#111118'),
        metalness: 0.4,
        roughness: 0.6,
      }),
    []
  );

  return (
    <group>
      {/* ── Пол — зеркальный ─────────────────────────────────── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={floorMat}>
        <planeGeometry args={[28, 28]} />
      </mesh>

      {/* Тёмный подиум под машиной */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]} material={podiumMat}>
        <planeGeometry args={[6.5, 3.8]} />
      </mesh>

      {/* Разделительные линии пола — крест */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} material={lineMat}>
        <planeGeometry args={[6.5, 0.025]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, Math.PI / 2, 0]} position={[0, 0.002, 0]} material={lineMat}>
        <planeGeometry args={[3.8, 0.025]} />
      </mesh>

      {/* ── Потолок ──────────────────────────────────────────── */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.5, 0]} material={ceilingMat}>
        <planeGeometry args={[28, 28]} />
      </mesh>

      {/* ── Стены ────────────────────────────────────────────── */}
      {/* Задняя */}
      <mesh position={[0, 2.75, -8.5]} material={wallMat}>
        <planeGeometry args={[28, 5.5]} />
      </mesh>
      {/* Левая */}
      <mesh position={[-8.5, 2.75, 0]} rotation={[0, Math.PI / 2, 0]} material={wallMat}>
        <planeGeometry args={[28, 5.5]} />
      </mesh>
      {/* Правая */}
      <mesh position={[8.5, 2.75, 0]} rotation={[0, -Math.PI / 2, 0]} material={wallMat}>
        <planeGeometry args={[28, 5.5]} />
      </mesh>
      {/* Передняя (за камерой) */}
      <mesh position={[0, 2.75, 9]} rotation={[0, Math.PI, 0]} material={wallMat}>
        <planeGeometry args={[28, 5.5]} />
      </mesh>

      {/* ── Металлические декоративные панели ────────────────── */}
      {/* Задняя стена — 3 секции */}
      <mesh position={[-3.5, 1.8, -8.48]} material={panelMat}>
        <planeGeometry args={[5.2, 3.2]} />
      </mesh>
      <mesh position={[3.5, 1.8, -8.48]} material={panelMat}>
        <planeGeometry args={[5.2, 3.2]} />
      </mesh>

      {/* ── KM Accent stripe — задняя стена ─────────────────── */}
      {/* Горизонтальные gold-линии */}
      <mesh position={[0, 1.05, -8.47]} material={neonGold}>
        <boxGeometry args={[22, 0.03, 0.02]} />
      </mesh>
      <mesh position={[0, 2.55, -8.47]} material={neonGold}>
        <boxGeometry args={[22, 0.015, 0.02]} />
      </mesh>

      {/* ── Неоновые потолочные полосы ───────────────────────── */}
      {/* Задний край потолка — синий */}
      <mesh position={[0, 5.45, -8.4]} material={neonBlue}>
        <boxGeometry args={[24, 0.05, 0.06]} />
      </mesh>

      {/* Левый край потолка — фиолетовый */}
      <mesh position={[-8.4, 5.45, 0]} rotation={[0, Math.PI / 2, 0]} material={neonViolet}>
        <boxGeometry args={[20, 0.05, 0.06]} />
      </mesh>

      {/* Правый край потолка — синий */}
      <mesh position={[8.4, 5.45, 0]} rotation={[0, Math.PI / 2, 0]} material={neonBlue}>
        <boxGeometry args={[20, 0.05, 0.06]} />
      </mesh>

      {/* Передний край — cyan */}
      <mesh position={[0, 5.45, 8.4]} material={neonCyan}>
        <boxGeometry args={[24, 0.05, 0.06]} />
      </mesh>

      {/* ── Неоновые потолочные прожекторные полосы (overhead) ─ */}
      {/* 3 полосы над машиной — gold */}
      <mesh position={[-1.5, 5.4, 0]} rotation={[0, 0, 0]} material={neonGold}>
        <boxGeometry args={[0.04, 0.04, 10]} />
      </mesh>
      <mesh position={[0, 5.4, 0]} material={neonGold}>
        <boxGeometry args={[0.04, 0.04, 10]} />
      </mesh>
      <mesh position={[1.5, 5.4, 0]} material={neonGold}>
        <boxGeometry args={[0.04, 0.04, 10]} />
      </mesh>

      {/* ── Вертикальные акценты — углы задней стены ──────────── */}
      <mesh position={[-6.5, 2.5, -8.46]} material={neonViolet}>
        <boxGeometry args={[0.04, 3.8, 0.04]} />
      </mesh>
      <mesh position={[6.5, 2.5, -8.46]} material={neonBlue}>
        <boxGeometry args={[0.04, 3.8, 0.04]} />
      </mesh>

      {/* Вертикальные акценты — боковые стены */}
      <mesh position={[-8.46, 2.5, -3]} rotation={[0, Math.PI / 2, 0]} material={neonGold}>
        <boxGeometry args={[0.04, 3.8, 0.04]} />
      </mesh>
      <mesh position={[-8.46, 2.5, 3]} rotation={[0, Math.PI / 2, 0]} material={neonCyan}>
        <boxGeometry args={[0.04, 3.8, 0.04]} />
      </mesh>
      <mesh position={[8.46, 2.5, -3]} rotation={[0, Math.PI / 2, 0]} material={neonCyan}>
        <boxGeometry args={[0.04, 3.8, 0.04]} />
      </mesh>
      <mesh position={[8.46, 2.5, 3]} rotation={[0, Math.PI / 2, 0]} material={neonGold}>
        <boxGeometry args={[0.04, 3.8, 0.04]} />
      </mesh>

      {/* ── Световые ресиверы (ceiling light panels) ─────────── */}
      {/* Эмуляция встроенных потолочных светильников */}
      {[-3, 0, 3].map((x) =>
        [-1.5, 1.5].map((z) => (
          <mesh key={`panel-${x}-${z}`} rotation={[Math.PI / 2, 0, 0]} position={[x, 5.49, z]} material={neonBlue}>
            <planeGeometry args={[0.6, 0.08]} />
          </mesh>
        ))
      )}
    </group>
  );
}
