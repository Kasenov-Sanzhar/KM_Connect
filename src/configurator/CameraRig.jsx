import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CAMERA_PRESETS } from './constants';

/**
 * Плавная анимация камеры.
 * Fixes:
 *  - Race condition: ждёт OrbitControls через RAF-loop (не setTimeout)
 *  - Чёрный экран: гарантирует начальную позицию даже без анимации
 *  - skipFirst сбрасывается при смене пресета → нет залипания
 */
export function CameraRig({ preset, controlsRef }) {
  const { camera } = useThree();
  const fromPos    = useRef(new THREE.Vector3());
  const fromTarget = useRef(new THREE.Vector3());
  const toPos      = useRef(new THREE.Vector3());
  const toTarget   = useRef(new THREE.Vector3());
  const t0         = useRef(0);
  const animating  = useRef(false);
  const duration   = 820;

  useEffect(() => {
    const p = CAMERA_PRESETS[preset] ?? CAMERA_PRESETS.front;
    toPos.current.set(...p.position);
    toTarget.current.set(...p.target);

    let rafId;
    let cancelled = false;

    const waitForControls = () => {
      if (cancelled) return;
      const ctrl = controlsRef.current;
      if (!ctrl) {
        rafId = requestAnimationFrame(waitForControls);
        return;
      }
      // Первый рендер или смена пресета — мгновенно ставим камеру
      camera.position.copy(toPos.current);
      ctrl.target.copy(toTarget.current);
      ctrl.update();
      t0.current = 0;
      animating.current = false;
    };

    rafId = requestAnimationFrame(waitForControls);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [preset, camera, controlsRef]);

  // Анимация при смене пресета после первой загрузки
  const prevPreset = useRef(preset);
  useEffect(() => {
    if (prevPreset.current === preset) return;
    prevPreset.current = preset;

    const ctrl = controlsRef.current;
    if (!ctrl) return;

    fromPos.current.copy(camera.position);
    fromTarget.current.copy(ctrl.target);

    const p = CAMERA_PRESETS[preset] ?? CAMERA_PRESETS.front;
    toPos.current.set(...p.position);
    toTarget.current.set(...p.target);

    t0.current = performance.now();
    animating.current = true;
  }, [preset, camera, controlsRef]);

  useFrame(() => {
    if (!animating.current) return;
    const ctrl = controlsRef.current;
    if (!ctrl) return;

    const elapsed = performance.now() - t0.current;
    if (elapsed >= duration) {
      camera.position.copy(toPos.current);
      ctrl.target.copy(toTarget.current);
      ctrl.update();
      animating.current = false;
      return;
    }

    const t = elapsed / duration;
    const k = 1 - Math.pow(1 - t, 3); // ease-out cubic
    camera.position.lerpVectors(fromPos.current, toPos.current, k);
    ctrl.target.lerpVectors(fromTarget.current, toTarget.current, k);
    ctrl.update();
  });

  return null;
}
