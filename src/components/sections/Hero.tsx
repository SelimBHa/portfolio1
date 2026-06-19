import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Download, Linkedin, ExternalLink } from 'lucide-react';
import MechanicalScene from '../3d/MechanicalScene';

const roles = [
  'Mechatronics Engineer',
  'Robotics Developer',
  'Mechanical Designer',
  'R&D Engineer',
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentRole, setCurrentRole] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <MechanicalScene />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 border border-accent/30 rounded-full text-accent text-sm font-mono tracking-widest uppercase">
            Engineering Portfolio
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="heading-xl mb-4"
        >
          <span className="text-white">SELIM BEN</span>
          <br />
          <span className="text-gradient">HARZALLAH</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-8 mb-6 overflow-hidden"
        >
          {roles.map((role, index) => (
            <motion.p
              key={role}
              initial={{ y: 20, opacity: 0 }}
              animate={{
                y: currentRole === index ? 0 : currentRole > index ? -30 : 30,
                opacity: currentRole === index ? 1 : 0
              }}
              transition={{ duration: 0.5 }}
              className={`font-heading text-xl md:text-2xl ${index === 0 ? '' : 'absolute left-0 right-0'}`}
              style={{ color: '#00E5FF' }}
            >
              {role}
            </motion.p>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-light-steel text-body max-w-2xl mx-auto mb-10"
        >
          Designing intelligent systems where mechanics, electronics and software meet.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#projects"
            className="btn-primary flex items-center gap-2 group"
          >
            View Projects
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/cv.pdf"
            download
            className="btn-secondary flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
          <a
            href="https://linkedin.com/in/selimbenharzallah"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost flex items-center gap-2"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-light-steel cursor-pointer hover:text-accent transition-colors"
          onClick={() => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-mono">Scroll to explore</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-primary/0 via-primary/0 to-primary z-5 pointer-events-none" />
    </section>
  );
}
