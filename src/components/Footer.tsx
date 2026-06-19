import { motion } from 'framer-motion';
import { Cog, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-steel/20 bg-secondary/30 relative">
      <div className="container-width px-6 md:px-12 lg:px-24 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center border border-accent/30">
              <Cog className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="font-heading text-lg">Selim Ben Harzallah</p>
              <p className="text-sm text-light-steel">Mechatronics Engineer</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:selim.benharzallah@email.com"
              className="w-10 h-10 rounded-lg bg-steel/10 border border-steel/20 flex items-center justify-center text-light-steel hover:text-accent hover:border-accent/40 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/selimbenharzallah"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-steel/10 border border-steel/20 flex items-center justify-center text-light-steel hover:text-accent hover:border-accent/40 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm text-light-steel">
              © 2024 Selim Ben Harzallah. All rights reserved.
            </p>
            <p className="text-xs text-light-steel/60 mt-1 font-mono">
              Engineered with precision.
            </p>
          </div>
        </div>

        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-6 md:right-12 -top-6 w-12 h-12 rounded-lg bg-accent flex items-center justify-center text-primary shadow-lg shadow-accent/30 hover:shadow-accent/50 transition-shadow"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  );
}
