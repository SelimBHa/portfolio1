import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Linkedin, Download, Send, Terminal, User, AtSign, MessageSquare } from 'lucide-react';

const terminalLines = [
  { type: 'system', text: '> Establishing connection...' },
  { type: 'progress', text: '  [████████████████████] 100%' },
  { type: 'success', text: '> Connection established.' },
  { type: 'info', text: '> Engineer located: Selim Ben Harzallah' },
  { type: 'status', text: '> Status: Ready for collaboration' },
  { type: 'prompt', text: '> Enter your message below:' },
];

function TerminalLine({ line, index }: { line: typeof terminalLines[0]; index: number }) {
  const colors: Record<string, string> = {
    system: 'text-light-steel',
    progress: 'text-accent',
    success: 'text-accent',
    info: 'text-white',
    status: 'text-accent-orange',
    prompt: 'text-accent',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.2 }}
      className={`font-mono text-sm ${colors[line.type]}`}
    >
      {line.text}
    </motion.div>
  );
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [showTerminal, setShowTerminal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (isInView) {
      setShowTerminal(true);
    }
  }, [isInView]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    setShowSuccess(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setShowSuccess(false), 4000);
  };

  const contactMethods = [
    {
      label: 'Email',
      value: 'selim.benharzallah@email.com',
      icon: Mail,
      href: 'mailto:selim.benharzallah@email.com',
      color: '#00E5FF',
    },
    {
      label: 'LinkedIn',
      value: '/in/selimbenharzallah',
      icon: Linkedin,
      href: 'https://linkedin.com/in/selimbenharzallah',
      color: '#FF7A00',
    },
    {
      label: 'Download CV',
      value: 'PDF Resume',
      icon: Download,
      href: '/cv.pdf',
      color: '#00E5FF',
    },
  ];

  return (
    <section
      id="contact"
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
            Contact
          </span>
          <h2 className="heading-lg mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-body text-light-steel max-w-2xl mx-auto">
            Ready to collaborate on innovative engineering projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="card mb-8">
              <h3 className="font-heading text-xl mb-6">Direct Contact</h3>
              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    download={method.label === 'Download CV' || undefined}
                    className="flex items-center gap-4 p-4 bg-steel/5 border border-steel/20 rounded-lg hover:border-accent/40 hover:bg-accent/5 transition-all group"
                  >
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${method.color}15` }}
                    >
                      <method.icon className="w-5 h-5" style={{ color: method.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="font-heading text-sm">{method.label}</p>
                      <p className="text-sm text-light-steel">{method.value}</p>
                    </div>
                    <Send className="w-4 h-4 text-light-steel group-hover:text-accent transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <div className="card border-accent/20 bg-secondary/80">
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-5 h-5 text-accent" />
                <h3 className="font-heading text-lg">System Terminal</h3>
              </div>
              <div className="bg-primary/50 rounded-lg p-4 font-mono text-sm space-y-2">
                {showTerminal && terminalLines.map((line, index) => (
                  <TerminalLine key={index} line={line} index={index} />
                ))}
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-accent mt-2"
                  >
                    {'> Message transmitted successfully.'}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="card">
              <h3 className="font-heading text-xl mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm text-light-steel mb-2">
                    <User className="w-4 h-4" />
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-steel/10 border border-steel/20 rounded-lg text-white placeholder-light-steel/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-light-steel mb-2">
                    <AtSign className="w-4 h-4" />
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-steel/10 border border-steel/20 rounded-lg text-white placeholder-light-steel/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-light-steel mb-2">
                    <MessageSquare className="w-4 h-4" />
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-steel/10 border border-steel/20 rounded-lg text-white placeholder-light-steel/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all resize-none"
                    placeholder="Describe your project or collaboration opportunity..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full"
                      />
                      Transmitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Transmit Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
