import { Environment, OrbitControls } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ConfiguratorCar } from './ConfiguratorCar';
import { CameraRig } from './CameraRig';
import { StudioRoom } from './StudioRoom';

// Инициализируем RectAreaLight один раз при загрузке модуля
RectAreaLightUniformsLib.init();

/**
 * KM Premium Detailing Studio Scene.
 *
 * ИЗМЕНЕНИЕ ОСВЕЩЕНИЯ:
 *   - Ambient: <ambientLight intensity / color>
 *   - Основной spot (с тенью): первый <spotLight>
 *   - Акцентные spots: остальные <spotLight>
 *   - Неоновые полосы (rect): <rectAreaLight> слева/справа
 *   - Атмосфера: <Environment preset="..."> — варианты: warehouse, studio, city, night, dawn
 *   - Туман: <fog args={['#цвет', near, far]}>
 *
 * ИЗМЕНЕНИЕ ENVIRONMENT:
 *   Поменяйте preset="warehouse" на любой из: apartment, city, dawn, forest,
 *   lobby, night, park, studio, sunset, warehouse
 */
export function DetailingStudio({
  glbUrl,
  colorHex,
  finish,
  viewer,
  cameraPreset,
  wheelTier,
}) {
  const controlsRef = useRef();

  return (
    <>
      {/* Фон — очень тёмный, почти чёрный с синим оттенком */}
      <color attach="background" args={['#050508']} />

      {/* Лёгкий туман для глубины — не заглушает сцену */}
      <fog attach="fog" args={['#050508', 14, 42]} />

      {/* ── Ambient — минимальный, чтобы тени не были абсолютно чёрными */}
      <ambientLight intensity={0.10} color="#99aacc" />

      {/* ── ОСНОВНОЙ SPOT — cinematic key light (с тенью) */}
      <spotLight
        castShadow
        position={[1.5, 6.5, 4.8]}
        angle={0.32}
        penumbra={0.72}
        intensity={3.4}
        color="#fff8f0"
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
      />

      {/* ── Fill light — мягкий синий с левого верха */}
      <spotLight
        position={[-4.8, 4.2, 2.5]}
        angle={0.55}
        penumbra={0.85}
        intensity={0.55}
        color="#4466cc"
      />

      {/* ── Rim light — контровой сзади-справа (выделяет силуэт) */}
      <spotLight
        position={[3.5, 3.8, -4.5]}
        angle={0.42}
        penumbra={0.78}
        intensity={0.80}
        color="#8855ff"
      />

      {/* ── Rim light левый — ещё один контровой */}
      <spotLight
        position={[-3.2, 3.2, -3.8]}
        angle={0.5}
        penumbra={0.8}
        intensity={0.45}
        color="#2244aa"
      />

      {/* ── Under-glow — снизу через пол, добавляет отражение */}
      <pointLight
        position={[0, 0.08, 0]}
        intensity={0.22}
        color="#C8A96E"
        distance={4.5}
        decay={2}
      />

      {/* ── RectAreaLight LEFT — голубая неоновая полоса */}
      <rectAreaLight
        width={9}
        height={0.18}
        color="#5588ff"
        intensity={5}
        position={[-7.8, 3.2, 1.5]}
        rotation={[0, Math.PI / 2, 0]}
      />

      {/* ── RectAreaLight RIGHT — фиолетовая неоновая полоса */}
      <rectAreaLight
        width={7}
        height={0.14}
        color="#aa66ff"
        intensity={4.2}
        position={[7.8, 2.8, -1.5]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      {/* ── RectAreaLight TOP — overhead тёплый overhead */}
      <rectAreaLight
        width={4}
        height={0.12}
        color="#C8A96E"
        intensity={2.8}
        position={[0, 5.3, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />

      {/* ── Environment — лучший баланс для авто */}
      <Environment preset="warehouse" background={false} />

      {/* ── Комната ── */}
      <StudioRoom />

      {/* ── Автомобиль ── */}
      <ConfiguratorCar
        url={glbUrl}
        colorHex={colorHex}
        finish={finish}
        viewer={viewer}
        wheelTier={wheelTier}
      />

      {/* ── OrbitControls — плавное вращение с damping ── */}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.048}
        rotateSpeed={0.65}
        zoomSpeed={0.8}
        minDistance={2.4}
        maxDistance={12}
        maxPolarAngle={Math.PI / 2 - 0.06}
        minPolarAngle={0.18}
        target={[0, 0.35, 0]}
      />

      {/* ── CameraRig — плавная анимация при смене пресета ── */}
      <CameraRig preset={cameraPreset} controlsRef={controlsRef} />
    </>
  );
}
