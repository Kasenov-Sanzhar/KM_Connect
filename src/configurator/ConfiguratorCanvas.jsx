import { Canvas } from '@react-three/fiber';
import { Suspense, useCallback, useState } from 'react';
import * as THREE from 'three';
import { DetailingStudio } from './DetailingStudio';
import { CAMERA_PRESETS, PERF } from './constants';

/** Минимальный fallback для Suspense внутри Canvas */
function SceneFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.001, 0.001, 0.001]} />
      <meshBasicMaterial transparent opacity={0} />
    </mesh>
  );
}

/**
 * R3F Canvas — главная точка входа в 3D.
 *
 * Оптимизации:
 *   - dpr ограничен [1, PERF.maxDPR]
 *   - shadows: PCFSoftShadowMap (баланс качество/скорость)
 *   - powerPreference: 'high-performance'
 *   - ACESFilmicToneMapping (кинематографичный)
 *   - onCreated: gl.setPixelRatio для корректного первого кадра
 *   - context lost: обрабатывается через onError
 */
export default function ConfiguratorCanvas(props) {
  const cam = CAMERA_PRESETS.front;
  const [contextLost, setContextLost] = useState(false);

  const handleCreated = useCallback(({ gl }) => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, []);

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  if (contextLost) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          gap: '12px',
          color: 'var(--text-muted)',
          fontSize: '13px',
        }}
      >
        <div style={{ fontSize: '28px' }}>⚠️</div>
        <div>GPU context lost. Reload to restore.</div>
        <button
          type="button"
          className="btn-ghost"
          style={{ fontSize: '11px' }}
          onClick={() => window.location.reload()}
        >
          Reload
        </button>
      </div>
    );
  }

  return (
    <Canvas
      className="configurator-canvas"
      shadows
      camera={{
        position: [...cam.position],
        fov: 36,
        near: 0.08,
        far: 120,
      }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        // stencil: false — не используем, экономим память
        stencil: false,
        // depth: true
        depth: true,
      }}
      dpr={[1, Math.min(
        typeof window !== 'undefined' ? window.devicePixelRatio : 1,
        PERF.maxDPR
      )]}
      onCreated={handleCreated}
      onError={handleContextLost}
    >
      <Suspense fallback={<SceneFallback />}>
        <DetailingStudio {...props} />
      </Suspense>
    </Canvas>
  );
}
