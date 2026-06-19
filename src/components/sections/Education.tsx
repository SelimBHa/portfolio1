import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const education = [
  {
    degree: 'Engineering Degree in Electromechanical Engineering',
    school: 'EPI Polytechnique',
    period: '2022 - 2024',
    description: 'Advanced engineering program focusing on electromechanical systems integration.',
  },
  {
    degree: "Research Master's Degree in Mechanical Engineering and Systems Engineering",
    school: 'ENISO',
    period: '2020 - 2023',
    description: 'Research-focused program in mechanical systems and engineering optimization.',
  },
  {
    degree: "Bachelor's Degree in Mechanical Engineering",
    school: 'ISSATSO',
    period: '2017 - 2020',
    description: 'Foundation in mechanical engineering principles and design methodology.',
  },
];

const certifications = [
  { name: 'SolidWorks CSWA', issuer: 'Dassault Systèmes', year: '2023' },
  { name: 'ALX Software Engineering', issuer: 'ALX Africa', year: '2024' },
  { name: 'Six Sigma Yellow Belt', issuer: 'Six Sigma', year: '2024' },
  { name: 'Six Sigma White Belt', issuer: 'Six Sigma', year: '2023' },
  { name: 'Excel Associate', issuer: 'Microsoft', year: '2023' },
  { name: 'MATLAB Onramp', issuer: 'MathWorks', year: '2022' },
  { name: 'Simulink Onramp', issuer: 'MathWorks', year: '2022' },
];

function EducationCard({ item, index }: {
  item: typeof education[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      <div className="card">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="font-heading text-lg mb-1">{item.degree}</h3>
            <div className="flex flex-wrap items-center gap-4 text-sm text-light-steel mb-3">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{item.school}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{item.period}</span>
              </div>
            </div>
            <p className="text-sm text-light-steel/80">{item.description}</p>
          </div>
        </div>
      </div>

      {index < education.length - 1 && (
        <div className="hidden lg:block absolute left-6 bottom-0 translate-y-full h-6 w-px bg-gradient-to-b from-accent/50 to-transparent" />
      )}
    </motion.div>
  );
}

function CertificationBadge({ cert, index }: {
  cert: typeof certifications[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="card p-4 hover:border-accent/40"
    >
      <div className="flex items-center gap-3">
        <Award className="w-5 h-5 text-accent shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-heading text-sm truncate">{cert.name}</p>
          <p className="text-xs text-light-steel/70">{cert.issuer}</p>
        </div>
        <span className="font-mono text-xs text-accent">{cert.year}</span>
      </div>
    </motion.div>
  );
}

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="education"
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
            Education
          </span>
          <h2 className="heading-lg">
            Academic <span className="text-gradient">Foundation</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h3 className="font-heading text-xl mb-6 text-accent">Degrees</h3>
            <div className="space-y-6">
              {education.map((item, index) => (
                <EducationCard key={item.school} item={item} index={index} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl mb-6 text-accent">Certifications</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {certifications.map((cert, index) => (
                <CertificationBadge key={cert.name} cert={cert} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
