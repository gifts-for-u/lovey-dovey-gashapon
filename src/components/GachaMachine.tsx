import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export type GachaPhase = 'idle' | 'cranking' | 'dropping' | 'revealed' | 'forgiven';

interface GachaMachineProps {
  phase: GachaPhase;
  activeColor: string;
  isGoldenReady: boolean;
}

interface InnerCapsuleData {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
}

const INNER_CAPSULES: InnerCapsuleData[] = [
  { position: [-0.36, 0.72, 0.22], rotation: [0.4, 0.2, 0.5], color: '#F7B2BD' },
  { position: [0.34, 0.76, 0.18], rotation: [-0.3, 0.6, -0.4], color: '#FDE2B8' },
  { position: [0.02, 0.68, 0.42], rotation: [0.6, -0.2, 0.2], color: '#D8C8F2' },
  { position: [-0.22, 0.84, -0.28], rotation: [-0.5, 0.3, 0.7], color: '#BFE3D0' },
  { position: [0.28, 0.88, -0.24], rotation: [0.2, -0.7, -0.3], color: '#F7C9B6' },
  { position: [-0.42, 1.04, -0.02], rotation: [0.8, 0.1, -0.5], color: '#FDE2B8' },
  { position: [0.05, 1.08, 0.12], rotation: [-0.4, 0.5, 0.3], color: '#F7B2BD' },
  { position: [0.38, 1.06, 0.05], rotation: [0.3, -0.4, 0.6], color: '#D8C8F2' },
];

function CapsuleMesh({
  color,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  color: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.01, 0]}>
        <sphereGeometry args={[0.19, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.01, 0]}>
        <sphereGeometry args={[0.19, 20, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial color="#FFFDF9" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.19, 0.012, 8, 24]} />
        <meshStandardMaterial color="#EAD7DC" roughness={0.5} />
      </mesh>
    </group>
  );
}

export function GachaMachine({ phase, activeColor, isGoldenReady }: GachaMachineProps) {
  const machineRef = useRef<THREE.Group>(null);
  const crankRef = useRef<THREE.Group>(null);
  const domeCapsulesRef = useRef<THREE.Group>(null);
  const droppedCapsuleRef = useRef<THREE.Group>(null);

  const phaseTime = useRef(0);
  const lastPhase = useRef<GachaPhase>(phase);

  const heartGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.14);
    shape.bezierCurveTo(0.16, -0.02, 0.2, 0.14, 0.09, 0.18);
    shape.bezierCurveTo(0.02, 0.2, 0, 0.12, 0, 0.1);
    shape.bezierCurveTo(0, 0.12, -0.02, 0.2, -0.09, 0.18);
    shape.bezierCurveTo(-0.2, 0.14, -0.16, -0.02, 0, -0.14);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.015,
      bevelThickness: 0.015,
    });
  }, []);

  useFrame((state, delta) => {
    if (lastPhase.current !== phase) {
      lastPhase.current = phase;
      phaseTime.current = 0;
    }
    phaseTime.current += delta;
    const t = phaseTime.current;
    const elapsed = state.clock.elapsedTime;

    const baseY = -0.32;

    if (machineRef.current) {
      if (phase === 'cranking') {
        machineRef.current.rotation.z = Math.sin(t * 28) * 0.045;
        machineRef.current.position.y = baseY + Math.abs(Math.sin(t * 14)) * 0.04;
      } else {
        machineRef.current.rotation.z = THREE.MathUtils.lerp(machineRef.current.rotation.z, 0, 0.15);
        machineRef.current.position.y = THREE.MathUtils.lerp(
          machineRef.current.position.y,
          baseY + Math.sin(elapsed * 1.4) * 0.02,
          0.1
        );
      }
    }

    if (crankRef.current) {
      if (phase === 'cranking') {
        const progress = Math.min(t / 1.05, 1);
        crankRef.current.rotation.z = -progress * Math.PI * 2;
      } else {
        crankRef.current.rotation.z = THREE.MathUtils.lerp(crankRef.current.rotation.z, 0, 0.15);
      }
    }

    if (domeCapsulesRef.current) {
      if (phase === 'cranking') {
        domeCapsulesRef.current.rotation.y += delta * 4.5;
        domeCapsulesRef.current.position.y = Math.abs(Math.sin(t * 16)) * 0.08;
      } else {
        domeCapsulesRef.current.position.y = THREE.MathUtils.lerp(
          domeCapsulesRef.current.position.y,
          0,
          0.12
        );
      }
    }

    if (droppedCapsuleRef.current) {
      if (phase === 'dropping' || phase === 'revealed') {
        const dropProgress = Math.min(t / 0.5, 1);
        const bounce = Math.sin(dropProgress * Math.PI) * 0.18;
        const targetZ = THREE.MathUtils.lerp(0.45, 0.92, dropProgress);
        const targetY = THREE.MathUtils.lerp(-0.42, -0.68, dropProgress) + bounce;
        droppedCapsuleRef.current.position.set(-0.28, targetY, targetZ);
        droppedCapsuleRef.current.rotation.x = dropProgress * Math.PI * 1.5;
        droppedCapsuleRef.current.visible = true;
      } else {
        droppedCapsuleRef.current.visible = false;
      }
    }
  });

  const bodyColor = isGoldenReady ? '#FCE4A6' : '#F5C6CE';

  return (
    <group ref={machineRef} position={[0, -0.32, 0]}>
      {/* Four cute pastel feet */}
      {[
        [-0.55, -1.04, 0.45],
        [0.55, -1.04, 0.45],
        [-0.55, -1.04, -0.45],
        [0.55, -1.04, -0.45],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.13, 0.16, 0.14, 16]} />
          <meshStandardMaterial color="#FFFDF9" roughness={0.5} />
        </mesh>
      ))}

      {/* Main Soft Clay Body */}
      <RoundedBox args={[1.65, 1.32, 1.32]} radius={0.18} smoothness={4} position={[0, -0.34, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={bodyColor} roughness={0.55} metalness={0.05} />
      </RoundedBox>

      {/* Cream Collar separating body & glass dome */}
      <mesh position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.78, 0.82, 0.14, 32]} />
        <meshStandardMaterial color="#FFFDF9" roughness={0.45} />
      </mesh>

      {/* Cute Heart Badge on Front */}
      <mesh geometry={heartGeometry} position={[0, -0.04, 0.65]} castShadow>
        <meshStandardMaterial color={isGoldenReady ? '#E5A93B' : '#D94F70'} roughness={0.4} />
      </mesh>

      {/* Dispenser Chute Frame (Front Left) */}
      <RoundedBox args={[0.56, 0.48, 0.18]} radius={0.08} smoothness={3} position={[-0.28, -0.62, 0.64]}>
        <meshStandardMaterial color="#FFFDF9" roughness={0.45} />
      </RoundedBox>
      <RoundedBox args={[0.42, 0.34, 0.12]} radius={0.05} smoothness={2} position={[-0.28, -0.63, 0.69]}>
        <meshStandardMaterial color="#3D282E" roughness={0.8} />
      </RoundedBox>

      {/* Protruding Catch Tray */}
      <RoundedBox args={[0.62, 0.1, 0.36]} radius={0.04} smoothness={2} position={[-0.28, -0.88, 0.78]} receiveShadow>
        <meshStandardMaterial color="#FFFDF9" roughness={0.45} />
      </RoundedBox>

      {/* Crank Dial & Rotating Handle (Front Right) */}
      <group position={[0.38, -0.45, 0.66]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.08, 28]} />
          <meshStandardMaterial color="#FFFDF9" roughness={0.4} />
        </mesh>
        <group ref={crankRef} position={[0, 0, 0.06]}>
          <RoundedBox args={[0.38, 0.09, 0.07]} radius={0.04} smoothness={3}>
            <meshStandardMaterial color={isGoldenReady ? '#E5A93B' : '#D94F70'} roughness={0.35} />
          </RoundedBox>
        </group>
      </group>

      {/* Inner Capsules inside Dome */}
      <group ref={domeCapsulesRef}>
        {INNER_CAPSULES.map((cap, idx) => (
          <CapsuleMesh
            key={idx}
            color={isGoldenReady ? '#E5A93B' : cap.color}
            position={cap.position}
            rotation={cap.rotation}
          />
        ))}
      </group>

      {/* Transparent Glass Dome */}
      <mesh position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.88, 32, 24]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.28}
          roughness={0.08}
          metalness={0.02}
          clearcoat={0.9}
          depthWrite={false}
        />
      </mesh>

      {/* Top Cap & Knob */}
      <mesh position={[0, 1.84, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.56, 0.14, 28]} />
        <meshStandardMaterial color={bodyColor} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.98, 0]} castShadow>
        <sphereGeometry args={[0.14, 20, 16]} />
        <meshStandardMaterial color={isGoldenReady ? '#E5A93B' : '#D94F70'} roughness={0.4} />
      </mesh>

      {/* Dropped Capsule emerging onto the tray */}
      <group ref={droppedCapsuleRef} visible={false}>
        <CapsuleMesh color={activeColor} scale={0.92} />
      </group>
    </group>
  );
}
