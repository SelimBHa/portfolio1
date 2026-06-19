import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Box, Wrench, Settings2, TrendingUp, Code2 } from 'lucide-react';

const skillCategories = [
  {
    title: 'CAD & Simulation',
    icon: Box,
    skills: ['SolidWorks', 'CATIA', 'AutoCAD', 'Abaqus FEA', 'MATLAB', 'Simulink'],
    color: '#00E5FF',
  },
  {
    title: 'Manufacturing',
    icon: Wrench,
    skills: ['CNC Machining', '3D Printing', 'Rapid Prototyping', 'Technical Drawing', 'DFM', 'DFA'],
    color: '#FF7A00',
  },
  {
    title: 'Robotics',
    icon: Settings2,
    skills: ['Kinematics', 'Dynamics', 'Control Systems', 'PID Control', 'Cable Robots'],
    color: '#00E5FF',
  },
  {
    title: 'Industrial Engineering',
    icon: TrendingUp,
    skills: ['DMAIC', '5S', 'Pareto Analysis', 'Ishikawa', 'QRQC', 'Root Cause Analysis'],
    color: '#FF7A00',
  },
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'C', 'C++', 'Java', 'VBA', 'Arduino'],
    color: '#00E5FF',
  },
];

function SkillCard({ category, index }: {
  category: typeof skillCategories[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group"
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${category.color}20` }}
        >
          <category.icon className="w-5 h-5" style={{ color: category.color }} />
        </div>
        <h3 className="font-heading text-lg">{category.title}</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {category.skills.map((skill, skillIndex) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3, delay: index * 0.1 + skillIndex * 0.05 }}
            className="flex items-center gap-2"
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: category.color }}
            />
            <span className="text-sm text-light-steel group-hover:text-white transition-colors">
              {skill}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="skills"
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
            Skills
          </span>
          <h2 className="heading-lg mb-4">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-body text-light-steel max-w-2xl mx-auto">
            Multidisciplinary skills spanning mechanical design, robotics, manufacturing,
            and software development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
