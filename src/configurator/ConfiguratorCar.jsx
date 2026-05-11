import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { applyCarPaint } from './paintUtils';
import { centerFitAndGround } from './fitUtils';
import {
  WHEEL_TIER_MULT,
  cacheWheelBaseScales,
  collectWheelMeshes,
  setWheelTierMultiplier,
  wheelPositionsFromBBox,
} from './wheelLogic';
import { ProceduralWheels } from './ProceduralWheels';

/**
 * Загружает GLB, центрирует, масштабирует, красит, управляет дисками.
 *
 * Архитектура:
 *   <group position rotation>   ← viewer.y / rotationY
 *     <primitive object={root}> ← вся GLB-сцена (кузов + родные колёса)
 *     [<ProceduralWheels>]      ← только если нет родных колёс
 *   </group>
 *
 * Ключевые фиксы vs. предыдущей версии:
 *  1. centerFitAndGround вызывается до collectWheelMeshes — bbox корректный
 *  2. wheelPositionsFromBBox получает worldBox + root → даёт local coords
 *  3. ProceduralWheels рендерится в том же space что и primitive
 *  4. cacheWheelBaseScales вызывается ПОСЛЕ fit, чтобы кэшировать уже
 *     scaled базовые размеры
 */
export function ConfiguratorCar({ url, colorHex, finish, viewer, wheelTier = 'base' }) {
  const { scene } = useGLTF(url);

  // clone(true) сохраняет иерархию, материалы и геометрии.
  // Новый clone нужен при каждом изменении url чтобы не мутировать кэш useGLTF.
  const root = useMemo(() => {
    const clone = scene.clone(true);
    // Убеждаемся что UUID материалов уникальны для этого экземпляра
    clone.traverse((o) => {
      if (o.isMesh && o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        o.material = mats.map((m) => m.clone());
      }
    });
    return clone;
  }, [scene, url]);

  const wheelMeshesRef  = useRef([]);
  const wheelLerpRef    = useRef(WHEEL_TIER_MULT[wheelTier] ?? 1);
  const [procPositions, setProcPositions] = useState(null);

  const fitHeight  = viewer?.fitHeight  ?? 1.82;
  const scaleMul   = viewer?.scale      ?? 1;
  const rotationY  = viewer?.rotationY  ?? 0;
  const offsetY    = viewer?.y          ?? 0;

  // ── Fit + wheel setup ──────────────────────────────────────────
  useLayoutEffect(() => {
    // 1. Центрируем и масштабируем ВСЮ сцену как единое целое
    const worldBox = centerFitAndGround(root, { fitHeight, scaleMul });

    // 2. Ищем родные wheel-меши (уже в правильных позициях после fit)
    const wheels = collectWheelMeshes(root);
    wheelMeshesRef.current = wheels;
    wheelLerpRef.current   = WHEEL_TIER_MULT[wheelTier] ?? 1;

    if (wheels.length > 0) {
      // Есть родные колёса — кэшируем их scale и применяем tier
      cacheWheelBaseScales(wheels);
      setWheelTierMultiplier(wheels, wheelLerpRef.current);
      setProcPositions(null); // не нужны процедурные
    } else {
      // Нет родных колёс — вычисляем позиции для процедурных
      // worldBox уже есть из centerFitAndGround
      root.updateMatrixWorld(true);
      const positions = wheelPositionsFromBBox(worldBox, root);
      setProcPositions(positions);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root, fitHeight, scaleMul, url]);

  // ── Покраска (отдельный effect чтобы не пересчитывать fit) ────
  useLayoutEffect(() => {
    applyCarPaint(root, colorHex, finish);
  }, [root, colorHex, finish]);

  // ── Анимация размера дисков при смене tier ─────────────────────
  useFrame((_, delta) => {
    const wheels = wheelMeshesRef.current;
    if (!wheels?.length) return;
    const target = WHEEL_TIER_MULT[wheelTier] ?? 1;
    wheelLerpRef.current += (target - wheelLerpRef.current) * Math.min(1, delta * 8);
    setWheelTierMultiplier(wheels, wheelLerpRef.current);
  });

  return (
    <group position={[0, offsetY, 0]} rotation={[0, rotationY, 0]}>
      {/* Вся GLB-сцена: кузов + родные колёса (если есть) */}
      <primitive object={root} />

      {/* Процедурные колёса — только если в GLB нет родных */}
      {procPositions && procPositions.length > 0 && (
        <ProceduralWheels positions={procPositions} tier={wheelTier} />
      )}
    </group>
  );
}
