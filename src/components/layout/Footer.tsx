import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from 'lucide-react';

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const socialLinks = [
  { icon: Github, href: 'https://github.com/junnu1729', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/junedjunnu', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/basha_june37232', label: 'Twitter' },
  {icon: Mail, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=bashajuned143@gmail.com', label: 'Email'}
];

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
              className="text-2xl font-display font-bold bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent inline-block mb-4"
            >
              {'<Dev />'}
            </a>
            <p className="text-dark-400 text-sm leading-relaxed max-w-xs">
              Building the future, one line of code at a time. Full-stack developer and AI enthusiast.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-dark-400 text-sm hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-dark-400 hover:text-primary-400 hover:border-primary-500/30 transition-all hoverable"
                  aria-label={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm flex items-center gap-1">
            Built with <Heart size={14} className="text-primary-400 fill-primary-400" /> by Juned &copy; {new Date().getFullYear()}
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-dark-400 hover:text-primary-400 hover:border-primary-500/30 transition-all hoverable"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
