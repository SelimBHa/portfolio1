import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const projects = [
  {
    title: 'Cable Driven Parallel Robot',
    role: 'Research Engineer',
    overview: 'Designed and developed a six degree-of-freedom cable driven robot for advanced manipulator research.',
    responsibilities: [
      'System architecture',
      'CAD design',
      'Dynamic analysis',
      'Kinematic analysis',
      'Simulation',
      'Prototyping',
    ],
    tools: ['SolidWorks', 'MATLAB', 'Simulink'],
    achievements: [
      'Improved performance across seven robot subsystems',
      'Designed and fabricated multiple prototype components',
      'Validated mechanical performance experimentally',
    ],
    type: 'robot',
    color: '#00E5FF',
  },
  {
    title: 'Electric Hoist Design',
    role: 'Mechanical Design Engineer',
    overview: 'Complete mechanical design and dimensioning of an industrial electric hoist system.',
    responsibilities: [
      'Shaft design',
      'Bearing selection',
      'Gear calculations',
      'Motor selection',
      'Structural analysis',
      'CAD modeling',
    ],
    tools: ['SolidWorks'],
    achievements: [
      'Full mechanical system design',
      'Complete technical documentation',
      'Validated structural integrity',
    ],
    type: 'mechanical',
    color: '#FF7A00',
  },
  {
    title: 'Surface Burnishing Tool',
    role: 'Mechanical Design Engineer',
    overview: 'Developed an innovative burnishing system for improved surface finishing and fatigue resistance.',
    responsibilities: [
      'Conceptual design',
      'FEA validation',
      'Prototype development',
      'Performance testing',
    ],
    tools: ['SolidWorks', 'Abaqus FEA'],
    achievements: [
      'Improved fatigue resistance by ~20%',
      'Applied FEA validation',
      'Obtained innovation patent',
    ],
    patent: 'INNORPI N°26989',
    type: 'innovation',
    color: '#00E5FF',
  },
  {
    title: 'Warehouse Flow Optimization',
    role: 'Industrial Engineer',
    overview: 'Optimized warehouse operations and inventory flow using Lean Six Sigma methodologies.',
    responsibilities: [
      'Process mapping',
      'DMAIC analysis',
      'VBA development',
      'System implementation',
    ],
    tools: ['DMAIC', 'Excel VBA', 'QR Codes', 'Lean Six Sigma'],
    achievements: [
      'Reduced search time',
      'Improved inventory traceability',
      'Enhanced operational efficiency',
    ],
    type: 'industrial',
    color: '#FF7A00',
  },
];

function RobotModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 0.1, 1.5]} />
        <meshStandardMaterial color="#3A4553" metalness={0.8} roughness={0.3} />
      </mesh>
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2;
        const x = Math.cos(angle) * 0.6;
        const z = Math.sin(angle) * 0.6;
        return (
          <group key={i}>
            <mesh position={[x, 0.5, z]}>
              <cylinderGeometry args={[0.05, 0.05, 1, 16]} />
              <meshStandardMaterial color="#00E5FF" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[x, 1, z]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#F5F5F5" metalness={0.9} roughness={0.1} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial color="#7D8A97" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

function GearboxModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.PI * 0.1;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.6, 32]} />
        <meshStandardMaterial color="#3A4553" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0.35]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
        <meshStandardMaterial color="#FF7A00" metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.5, 16]} />
        <meshStandardMaterial color="#F5F5F5" metalness={0.95} roughness={0.1} />
      </mesh>
      {[-0.4, 0.4].map((y, i) => (
        <mesh key={i} position={[0, y, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.25, 0.05, 16, 32]} />
          <meshStandardMaterial color="#7D8A97" metalness={0.9} roughness={0.15} />
        </mesh>
      ))}
    </group>
  );
}

function PatentModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 1.5, 0.05]} />
        <meshStandardMaterial color="#111827" metalness={0.3} roughness={0.7} />
      </mesh>
      {[0, 0.3, 0.6, 0.9].map((y, i) => (
        <mesh key={i} position={[-0.4, y - 0.45, 0.04]}>
          <boxGeometry args={[0.8, 0.02, 0.01]} />
          <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={0.3} />
        </mesh>
      ))}
      <mesh position={[0.3, -0.55, 0.04]}>
        <boxGeometry args={[0.4, 0.2, 0.01]} />
        <meshStandardMaterial color="#3A4553" metalness={0.5} roughness={0.5} />
      </mesh>
    </group>
  );
}

function DashboardModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.6, 1, 0.1]} />
        <meshStandardMaterial color="#3A4553" metalness={0.8} roughness={0.3} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-0.5 + i * 0.5, 0.2, 0.06]}>
          <boxGeometry args={[0.3, 0.3, 0.02]} />
          <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={`bar-${i}`} position={[-0.5 + i * 0.15, -0.2 + i * 0.05, 0.06]}>
          <boxGeometry args={[0.08, 0.2 + i * 0.1, 0.02]} />
          <meshStandardMaterial color="#FF7A00" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function ProjectModel({ type }: { type: string }) {
  return (
    <div className="w-full h-48 md:h-56">
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#00E5FF" />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          {type === 'robot' && <RobotModel />}
          {type === 'mechanical' && <GearboxModel />}
          {type === 'innovation' && <PatentModel />}
          {type === 'industrial' && <DashboardModel />}
        </Float>
      </Canvas>
    </div>
  );
}

function ProjectCard({ project, index }: {
  project: typeof projects[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="card group"
    >
      <div className="mb-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-light-steel/70">
              {project.role}
            </span>
            <h3 className="font-heading text-xl mt-1">{project.title}</h3>
          </div>
          <div
            className="px-3 py-1 rounded-full text-xs font-mono"
            style={{
              backgroundColor: `${project.color}20`,
              color: project.color,
            }}
          >
            {project.type}
          </div>
        </div>
        <p className="text-body text-light-steel text-sm">{project.overview}</p>
      </div>

      <ProjectModel type={project.type} />

      <div className="mt-4 space-y-4">
        <div>
          <p className="text-xs text-light-steel/70 mb-2 font-mono uppercase tracking-wider">Key Contributions</p>
          <div className="flex flex-wrap gap-2">
            {project.responsibilities.map((item) => (
              <span
                key={item}
                className="px-2 py-1 bg-steel/10 border border-steel/30 rounded text-xs text-light-steel"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-light-steel/70 mb-2 font-mono uppercase tracking-wider">Tools & Methods</p>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="px-2 py-1 rounded text-xs"
                style={{ backgroundColor: `${project.color}15`, color: project.color }}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-steel/20">
          {project.achievements.map((achievement, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-light-steel mb-1">
              <div className="w-1 h-1 rounded-full" style={{ backgroundColor: project.color }} />
              {achievement}
            </div>
          ))}
        </div>

        {project.patent && (
          <div className="mt-3 p-3 bg-accent/5 border border-accent/20 rounded-lg">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-accent" />
              <span className="font-mono text-sm text-accent">Patent: {project.patent}</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-padding bg-secondary/30 relative"
    >
      <div className="absolute inset-0 mechanical-pattern opacity-5 pointer-events-none" />

      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 border border-accent/30 rounded-full text-accent text-sm font-mono mb-4 tracking-widest uppercase">
            Projects
          </span>
          <h2 className="heading-lg mb-4">
            Engineering <span className="text-gradient">Case Studies</span>
          </h2>
          <p className="text-body text-light-steel max-w-2xl mx-auto">
            From concept to execution. Real engineering projects with measurable impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
