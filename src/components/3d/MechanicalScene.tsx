import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

function Gear({ position, scale, rotationSpeed, teeth = 12 }: {
  position: [number, number, number];
  scale: number;
  rotationSpeed: number;
  teeth?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const gearShape = useMemo(() => {
    const shape = new THREE.Shape();
    const innerRadius = 0.3;
    const outerRadius = 0.5;

    for (let i = 0; i < teeth; i++) {
      const angle = (i / teeth) * Math.PI * 2;
      const nextAngle = ((i + 0.5) / teeth) * Math.PI * 2;

      if (i === 0) {
        shape.moveTo(
          Math.cos(angle) * outerRadius,
          Math.sin(angle) * outerRadius
        );
      }

      shape.lineTo(
        Math.cos(nextAngle) * innerRadius,
        Math.sin(nextAngle) * innerRadius
      );
      shape.lineTo(
        Math.cos(((i + 1) / teeth) * Math.PI * 2) * outerRadius,
        Math.sin(((i + 1) / teeth) * Math.PI * 2) * outerRadius
      );
    }

    return shape;
  }, [teeth]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * rotationSpeed;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <extrudeGeometry args={[gearShape, { depth: 0.2, bevelEnabled: false }]} />
      <meshStandardMaterial
        color="#3A4553"
        metalness={0.9}
        roughness={0.2}
        envMapIntensity={1}
      />
    </mesh>
  );
}

function Bearing({ position, scale = 1 }: {
  position: [number, number, number];
  scale?: number;
}) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      <mesh>
        <torusGeometry args={[0.5, 0.15, 16, 32]} />
        <meshStandardMaterial color="#7D8A97" metalness={0.95} roughness={0.1} />
      </mesh>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh key={i} position={[
          Math.cos((i / 8) * Math.PI * 2) * 0.35,
          Math.sin((i / 8) * Math.PI * 2) * 0.35,
          0
        ]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#F5F5F5" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

function Shaft({ position, length = 4, rotation = [0, 0, 0] }: {
  position: [number, number, number];
  length?: number;
  rotation?: [number, number, number];
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <cylinderGeometry args={[0.1, 0.1, length, 32]} />
      <meshStandardMaterial color="#7D8A97" metalness={0.95} roughness={0.15} />
    </mesh>
  );
}

function Motor({ position, scale = 1 }: {
  position: [number, number, number];
  scale?: number;
}) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.children[3].rotation.z = state.clock.elapsedTime * 2;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.7, 1.2, 32]} />
        <meshStandardMaterial color="#3A4553" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.65]}>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
        <meshStandardMaterial color="#00E5FF" metalness={0.8} roughness={0.2} emissive="#00E5FF" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.8]} />
        <meshStandardMaterial color="#111827" metalness={0.7} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.7]}>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
        <meshStandardMaterial color="#F5F5F5" metalness={0.95} roughness={0.1} />
      </mesh>
    </group>
  );
}

function StructuralPlate({ position, size = [2, 0.1, 2] }: {
  position: [number, number, number];
  size?: [number, number, number];
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color="#3A4553" metalness={0.7} roughness={0.4} />
    </mesh>
  );
}

function FloatingParticles() {
  const count = 50;
  const positions = useMemo(() => {
    const pos: number[] = [];
    for (let i = 0; i < count; i++) {
      pos.push(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      );
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={new Float32Array(positions)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#00E5FF" transparent opacity={0.6} />
    </points>
  );
}

function Assembly() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Gear position={[-1.5, 0, 0]} scale={1.2} rotationSpeed={0.5} teeth={16} />
      <Gear position={[0.5, 0.3, 0]} scale={0.8} rotationSpeed={-0.8} teeth={12} />
      <Gear position={[1.8, -0.3, 0]} scale={0.6} rotationSpeed={1.2} teeth={8} />

      <Shaft position={[-1.5, 0, 0.3]} length={2} rotation={[Math.PI / 2, 0, 0]} />
      <Shaft position={[0.5, 0.3, 0.3]} length={1.5} rotation={[Math.PI / 2, 0, 0]} />

      <Bearing position={[-1.5, 0, 0.8]} scale={0.6} />
      <Bearing position={[-1.5, 0, -0.5]} scale={0.6} />
      <Bearing position={[0.5, 0.3, 0.6]} scale={0.4} />

      <Motor position={[-3, -0.5, 0]} scale={0.8} />

      <StructuralPlate position={[0, -1.5, 0]} size={[5, 0.1, 3]} />
      <StructuralPlate position={[0, 1.5, 0]} size={[5, 0.1, 3]} />

      <FloatingParticles />
    </group>
  );
}

export default function MechanicalScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#00E5FF" />
        <spotLight position={[0, 10, 0]} intensity={0.5} angle={0.3} penumbra={1} color="#00E5FF" />

        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
          <Assembly />
        </Float>

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
