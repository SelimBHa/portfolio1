import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Calendar, TrendingUp } from 'lucide-react';

const experiences = [
  {
    company: 'DRÄXLMAIER',
    role: 'Continuous Improvement Engineer',
    period: '2024',
    description: 'Led process optimization initiatives using Lean Six Sigma methodologies.',
    achievements: [
      'Optimized production flow using DMAIC methodology',
      'Reduced process duration by 141 minutes',
      'Developed digital inventory management system',
      'Created Excel VBA application for tracking',
      'Implemented QR Code inventory tracking system',
    ],
    methodologies: ['Lean Manufacturing', 'Six Sigma', 'QRQC', 'Pareto', 'Ishikawa', '5S'],
    results: ['20% efficiency improvement', 'Significant operational waste reduction'],
    highlight: true,
  },
  {
    company: 'DRÄXLMAIER',
    role: 'Process Analysis Intern',
    period: '2023',
    description: 'Conducted analysis of maintenance workflows and operational processes.',
    achievements: [
      'Conducted maintenance flow analysis',
      'Identified operational inefficiencies',
      'Supported preventive maintenance activities',
    ],
    methodologies: [],
    results: [],
    highlight: false,
  },
];

function ExperienceCard({ experience, index }: {
  experience: typeof experiences[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative ${experience.highlight ? 'lg:col-span-2' : ''}`}
    >
      <div className={`card h-full ${experience.highlight ? 'border-accent/30' : ''}`}>
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-accent" />
              <h3 className="font-heading text-xl">{experience.company}</h3>
            </div>
            <p className="text-accent font-medium">{experience.role}</p>
          </div>
          <div className="flex items-center gap-2 text-light-steel">
            <Calendar className="w-4 h-4" />
            <span className="font-mono text-sm">{experience.period}</span>
          </div>
        </div>

        <p className="text-body text-light-steel mb-6">{experience.description}</p>

        <div className="space-y-3 mb-6">
          {experience.achievements.map((achievement, aIndex) => (
            <motion.div
              key={achievement}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.3, delay: index * 0.15 + aIndex * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
              <span className="text-sm text-light-steel">{achievement}</span>
            </motion.div>
          ))}
        </div>

        {experience.methodologies.length > 0 && (
          <div className="mb-6">
            <p className="text-xs text-light-steel/70 mb-2 font-mono uppercase tracking-wider">Applied Methodologies</p>
            <div className="flex flex-wrap gap-2">
              {experience.methodologies.map((method) => (
                <span
                  key={method}
                  className="px-2 py-1 bg-steel/10 border border-steel/30 rounded text-xs text-light-steel"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        )}

        {experience.results.length > 0 && (
          <div className="pt-4 border-t border-steel/20">
            <p className="text-xs text-light-steel/70 mb-2 font-mono uppercase tracking-wider">Key Results</p>
            <div className="flex flex-wrap gap-3">
              {experience.results.map((result) => (
                <div
                  key={result}
                  className="flex items-center gap-2 text-sm"
                >
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span className="text-white">{result}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="experience"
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
            Experience
          </span>
          <h2 className="heading-lg">
            Professional <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.role} experience={experience} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
