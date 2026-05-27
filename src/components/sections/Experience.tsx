import { motion } from 'framer-motion';
import { Briefcase, Award, Medal, ExternalLink } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { experiences, certificates, achievements } from '../../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Experience & Achievements" subtitle="My Journey" />

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto mb-20">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-cyan-500 to-primary-500/20" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative flex items-start gap-6 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary-500 ring-4 ring-dark-950 z-10" />

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <GlassCard className="p-5" hover={true}>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono ${
                        exp.type === 'internship'
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                          : exp.type === 'freelance'
                          ? 'bg-accent-500/10 text-accent-400 border border-accent-500/20'
                          : 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                      }`}>
                        <Briefcase size={12} />
                        {exp.type}
                      </span>
                      <span className="text-xs font-mono text-dark-500">{exp.duration}</span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-white mb-1">{exp.role}</h3>
                    <p className="text-cyan-400 text-sm mb-3">{exp.company}</p>
                    <p className="text-dark-400 text-sm mb-3">{exp.description}</p>
                    <ul className="space-y-1.5">
                      {exp.achievements.map((a) => (
                        <li key={a} className="text-dark-300 text-sm flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificates & Achievements grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Certificates */}
          <div>
            <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
              <Medal className="text-accent-400" size={24} /> Certificates
            </h3>
            <div className="space-y-4">
              {certificates.map((cert, i) => (
                <GlassCard key={cert.id} delay={i * 0.1} className="p-4" hover={true}>
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-white text-sm">{cert.title}</h4>
                      <p className="text-dark-400 text-xs mt-0.5">{cert.issuer} &middot; {cert.date}</p>
                    </div>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-dark-400 hover:text-primary-400 hover:bg-primary-500/10 transition-all"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
              <Award className="text-primary-400" size={24} /> Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((ach, i) => (
                <GlassCard key={ach.id} delay={i * 0.1} className="p-4" hover={true}>
                  <div className="relative z-10">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/10 shrink-0">
                        <Award size={16} className="text-accent-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm">{ach.title}</h4>
                        <p className="text-dark-400 text-xs mt-1">{ach.description}</p>
                        <p className="text-dark-500 text-xs font-mono mt-1">{ach.date}</p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
