import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { GachaMachine, GachaPhase } from './GachaMachine';

interface GachaSceneProps {
  phase: GachaPhase;
  activeColor: string;
  isGoldenReady: boolean;
}

export function GachaScene({ phase, activeColor, isGoldenReady }: GachaSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.55, 5.5], fov: 42 }}
      shadows
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.15} color="#FFF5EB" />
      <directionalLight
        position={[3.5, 5, 4]}
        intensity={1.35}
        color="#FFF9F2"
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[-3, 2, -2]} intensity={0.45} color="#FADADD" />

      <GachaMachine
        phase={phase}
        activeColor={activeColor}
        isGoldenReady={isGoldenReady}
      />

      <ContactShadows
        position={[0, -1.44, 0]}
        opacity={0.28}
        scale={5.5}
        blur={2.4}
        far={3}
        color="#4A353B"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.85}
        rotateSpeed={0.7}
      />
    </Canvas>
  );
}
