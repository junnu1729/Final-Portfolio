import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, Code2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { education } from '../../data/experience';

const highlights = [
  { icon: Code2, label: '1+ Years', desc: 'Coding Experience' },
  { icon: Briefcase, label: '15+', desc: 'Projects Delivered' },
  { icon: GraduationCap, label: '8.9 CGPA', desc: 'Academic Score' },
  { icon: MapPin, label: 'Kurnool, India', desc: 'Based In' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle="Who I Am" />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Introduction */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-dark-300 leading-relaxed text-lg mb-6">
                I'm a final-year Electronics and Communication Engineering student with a deep passion
                for building technology that matters. My journey spans full-stack web
                development and artificial intelligence, where I bring ideas to life with
                clean code and creative solutions.
              </p>
              <p className="text-dark-300 leading-relaxed text-lg mb-6">
                From crafting responsive, user-centric interfaces to training machine
                learning models that solve real-world problems, I thrive at the
                intersection of design and engineering. I believe in writing code that is
                not just functional but elegant, maintainable, and scalable.
              </p>
              <p className="text-dark-300 leading-relaxed text-lg mb-8">
                When I'm not coding, you'll find me exploring new frameworks, contributing
                to open-source projects, or mentoring fellow developers. I'm always eager
                to take on challenges that push the boundaries of what's possible.
              </p>
            </motion.div>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <GlassCard key={item.label} delay={i * 0.1} className="p-4">
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">{item.label}</p>
                      <p className="text-dark-400 text-xs">{item.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Right - Education & Info */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-display font-bold text-white mb-4">Education</h3>
              {education.map((edu, i) => (
                <GlassCard key={edu.id} delay={i * 0.15} className="p-5 mb-4">
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-white">{edu.degree}</h4>
                      <span className="text-xs font-mono text-primary-400 bg-primary-500/10 px-2 py-1 rounded">
                        {edu.grade}
                      </span>
                    </div>
                    <p className="text-dark-400 text-sm mb-1">{edu.institution}</p>
                    <p className="text-dark-500 text-xs font-mono mb-3">{edu.duration}</p>
                    <ul className="space-y-1">
                      {edu.highlights.map((h) => (
                        <li key={h} className="text-dark-300 text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              ))}
            </motion.div>

            {/* What I'm doing */}
            <GlassCard delay={0.3} className="p-5">
              <div className="relative z-10">
                <h3 className="text-xl font-display font-bold text-white mb-3">Currently</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <div>
                      <p className="text-white text-sm font-medium">Building AI-powered applications</p>
                      <p className="text-dark-400 text-xs">Exploring LLM integrations and RAG architectures</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <div>
                      <p className="text-white text-sm font-medium">Contributing to open source</p>
                      <p className="text-dark-400 text-xs">Active contributor to ML and DevTools projects</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
                    <div>
                      <p className="text-white text-sm font-medium">Seeking full-time opportunities</p>
                      <p className="text-dark-400 text-xs">Full-stack / AI engineer roles for 2026</p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
