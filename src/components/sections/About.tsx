import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cog, Layers, Code, Settings, Zap, Award, Gauge } from 'lucide-react';

const competencies = [
  { label: 'Mechanical Engineering', value: 95, icon: Cog },
  { label: 'CAD Design', value: 95, icon: Layers },
  { label: 'Robotics', value: 90, icon: Settings },
  { label: 'Product Development', value: 90, icon: Zap },
  { label: 'Industrial Engineering', value: 85, icon: Gauge },
  { label: 'Lean Six Sigma', value: 85, icon: Award },
  { label: 'Programming', value: 80, icon: Code },
];

const disciplines = [
  'Mechanical Engineering',
  'Robotics',
  'CAD Design',
  'Automation',
  'Software Development',
  'Lean Six Sigma',
  'Manufacturing Optimization',
];

function ProgressBar({ label, value, index, icon: Icon }: {
  label: string;
  value: number;
  index: number;
  icon: React.ElementType;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-accent" />
          <span className="font-heading text-sm md:text-base">{label}</span>
        </div>
        <span className="font-mono text-accent text-sm">{value}%</span>
      </div>
      <div className="h-2 bg-steel/20 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-accent to-accent/70 rounded-full relative"
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(0,229,255,0.8)]" />
        </motion.div>
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative"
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
            About
          </span>
          <h2 className="heading-lg">
            Engineering <span className="text-gradient">Beyond Boundaries</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-8">
              <p className="text-body text-light-steel mb-6">
                My name is <span className="text-white font-semibold">Selim Ben Harzallah</span>.
              </p>
              <p className="text-body text-light-steel mb-6">
                I am a Mechatronics Engineer with expertise in mechanical design, robotics,
                software systems, and industrial optimization.
              </p>
              <p className="text-body text-light-steel mb-6">
                My work focuses on transforming ideas into industrial-ready solutions by
                combining engineering analysis, product development methodologies, and
                multidisciplinary problem solving.
              </p>
              <p className="text-body text-light-steel">
                I enjoy creating systems that are not only functional but also reliable,
                efficient, and scalable.
              </p>
            </div>

            <div className="border-t border-steel/20 pt-8">
              <h3 className="font-heading text-lg mb-4 text-accent">Engineering Journey</h3>
              <div className="flex flex-wrap gap-2">
                {disciplines.map((discipline, index) => (
                  <motion.span
                    key={discipline}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                    className="px-3 py-1 bg-steel/10 border border-steel/30 rounded text-sm text-light-steel hover:border-accent/50 hover:text-accent transition-colors"
                  >
                    {discipline}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card"
          >
            <div className="flex items-center gap-2 mb-6">
              <Gauge className="w-5 h-5 text-accent" />
              <h3 className="font-heading text-lg">Engineering Profile</h3>
            </div>
            <div className="space-y-6">
              {competencies.map((item, index) => (
                <ProgressBar
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  index={index}
                  icon={item.icon}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
