import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, ChevronRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { projects, projectCategories, type Project } from '../../data/projects';

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-2xl bg-dark-900 border border-white/10 p-6 md:p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-dark-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 md:h-64 object-cover rounded-xl mb-6"
        />

        <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">{project.title}</h2>
        <span className="inline-block px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs font-mono mb-4">
          {project.category}
        </span>

        <p className="text-dark-300 mb-6">{project.description}</p>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Problem Statement</h3>
            <p className="text-dark-400">{project.problemStatement}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Key Features</h3>
            <ul className="space-y-1">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-dark-300">
                  <ChevronRight size={14} className="text-cyan-400" /> {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-dark-200 text-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Challenges Solved</h3>
            <ul className="space-y-1">
              {project.challenges.map((c) => (
                <li key={c} className="flex items-center gap-2 text-dark-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-400" /> {c}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Future Improvements</h3>
            <ul className="space-y-1">
              {project.futureImprovements.map((f) => (
                <li key={f} className="flex items-center gap-2 text-dark-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium hover:from-primary-400 hover:to-primary-500 transition-all"
          >
            <ExternalLink size={16} /> Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-dark-200 font-medium hover:bg-white/10 hover:text-white transition-all"
          >
            <Github size={16} /> Source Code
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Featured Projects" subtitle="My Work" />

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {projectCategories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-primary-500 to-cyan-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white/5 border border-white/10 text-dark-300 hover:text-white hover:border-primary-500/30'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <GlassCard className="h-full flex flex-col group cursor-pointer" hover={true}>
                  <div className="relative z-10 flex flex-col h-full" onClick={() => setSelectedProject(project)}>
                    <div className="relative overflow-hidden rounded-t-xl -mx-0 -mt-0">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 to-transparent" />
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-dark-950/60 backdrop-blur-sm text-xs font-mono text-primary-400 border border-primary-500/20">
                        {project.category}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-dark-400 text-sm mb-4 line-clamp-3 flex-1">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.technologies.slice(0, 4).map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded text-xs bg-white/5 text-dark-300 border border-white/5">
                            {t}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-0.5 rounded text-xs text-dark-500">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <div className="flex gap-3">
                          <a
                            href={project.liveUrl}
                            onClick={(e) => e.stopPropagation()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-dark-400 hover:text-cyan-400 transition-colors"
                          >
                            <ExternalLink size={16} />
                          </a>
                          <a
                            href={project.githubUrl}
                            onClick={(e) => e.stopPropagation()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-dark-400 hover:text-white transition-colors"
                          >
                            <Github size={16} />
                          </a>
                        </div>
                        <span className="text-xs text-primary-400 font-mono flex items-center gap-1 group-hover:gap-2 transition-all">
                          Details <ChevronRight size={12} />
                        </span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
