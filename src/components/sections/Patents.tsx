import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const patentTimeline = [
  {
    year: '2017',
    title: 'Mechanical Engineering Studies',
    description: 'Began foundational engineering education at ISSATSO',
    type: 'education',
  },
  {
    year: '2020',
    title: 'Surface Burnishing Innovation',
    description: 'Developed innovative burnishing system concept',
    type: 'innovation',
  },
  {
    year: '2021',
    title: 'Electric Hoist Design',
    description: 'Complete mechanical design of industrial hoist system',
    type: 'project',
  },
  {
    year: '2023',
    title: 'Cable Robot Development',
    description: 'Six DOF cable driven parallel robot research',
    type: 'project',
  },
  {
    year: '2024',
    title: 'DRÄXLMAIER Optimization',
    description: '20% efficiency improvement through Lean Six Sigma',
    type: 'experience',
  },
  {
    year: 'Future',
    title: 'Advanced Robotics & R&D',
    description: 'Continuing innovation in engineering systems',
    type: 'future',
  },
];

function PatentModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.5, 3, 0.05]} />
        <meshStandardMaterial color="#0B0F14" metalness={0.3} roughness={0.8} />
      </mesh>

      <mesh position={[0, 1.1, 0.03]}>
        <boxGeometry args={[2, 0.02, 0.01]} />
        <meshStandardMaterial color="#3A4553" metalness={0.5} roughness={0.5} />
      </mesh>

      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[-0.8, 0.7 - i * 0.35, 0.03]}>
          <boxGeometry args={[1.6, 0.02, 0.01]} />
          <meshStandardMaterial color="#7D8A97" metalness={0.4} roughness={0.6} />
        </mesh>
      ))}

      <mesh position={[0.6, -0.8, 0.04]}>
        <boxGeometry args={[0.8, 0.4, 0.01]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={0.5} metalness={0.9} roughness={0.1} />
      </mesh>

      <mesh position={[-0.8, 0.9, 0.04]}>
        <boxGeometry args={[0.3, 0.15, 0.01]} />
        <meshStandardMaterial color="#FF7A00" emissive="#FF7A00" emissiveIntensity={0.3} metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function TimelineItem({ item, index, isLast }: {
  item: typeof patentTimeline[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const typeColors = {
    education: '#00E5FF',
    innovation: '#FF7A00',
    project: '#00E5FF',
    experience: '#FF7A00',
    future: '#00E5FF',
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative flex gap-6"
    >
      <div className="flex flex-col items-center">
        <div
          className="w-4 h-4 rounded-full shrink-0"
          style={{ backgroundColor: typeColors[item.type as keyof typeof typeColors] }}
        />
        {!isLast && (
          <div className="w-px flex-1 bg-gradient-to-b from-steel/40 to-transparent my-2" />
        )}
      </div>

      <div className="pb-8">
        <div className="flex items-center gap-3 mb-2">
          <span
            className="font-mono text-sm"
            style={{ color: typeColors[item.type as keyof typeof typeColors] }}
          >
            {item.year}
          </span>
          <span className="px-2 py-0.5 bg-steel/10 border border-steel/30 rounded text-xs text-light-steel capitalize">
            {item.type}
          </span>
        </div>
        <h4 className="font-heading text-lg mb-1">{item.title}</h4>
        <p className="text-sm text-light-steel">{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function Patents() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="patents"
      ref={sectionRef}
      className="section-padding bg-secondary/30 relative"
    >
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 border border-accent/30 rounded-full text-accent text-sm font-mono mb-4 tracking-widest uppercase">
            Innovation
          </span>
          <h2 className="heading-lg mb-4">
            Patents & <span className="text-gradient">Timeline</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="card mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-accent" />
                <h3 className="font-heading text-xl">Innovation Patent</h3>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-accent">INNORPI</span>
                <span className="text-light-steel">|</span>
                <span className="font-mono text-white">Patent N°26989</span>
              </div>
              <p className="text-body text-light-steel mb-4">
                Surface burnishing tool for improved fatigue resistance. Validated through
                FEA analysis with approximately 20% improvement in fatigue performance.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-accent/10 border border-accent/30 rounded text-sm text-accent">
                  FEA Validated
                </span>
                <span className="px-3 py-1 bg-accent-orange/10 border border-accent-orange/30 rounded text-sm text-accent-orange">
                  Patented
                </span>
              </div>
            </div>

            <div className="h-64 md:h-80">
              <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
                <ambientLight intensity={0.4} />
                <directionalLight position={[5, 5, 5]} intensity={0.8} />
                <pointLight position={[-5, 0, 2]} intensity={0.3} color="#00E5FF" />
                <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
                  <PatentModel />
                </Float>
              </Canvas>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-heading text-xl mb-6 text-accent">Engineering Journey</h3>
            <div className="relative">
              {patentTimeline.map((item, index) => (
                <TimelineItem
                  key={item.year}
                  item={item}
                  index={index}
                  isLast={index === patentTimeline.length - 1}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
