import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code, Server, Database, Brain, Wrench,
  Terminal, Palette, FileCode, Atom, Globe, Wind,
  LayoutGrid, Route, FlaskConical, Plug, Table,
  HardDrive, Zap, GitBranch, Container, Cloud, Monitor,
  Eye, BarChart3, MessageSquare, Shield, type LucideIcon
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { skillCategories, type SkillCategory } from '../../data/skills';

const iconMap: Record<string, LucideIcon> = {
  code: Code, palette: Palette, 'file-code': FileCode, atom: Atom, globe: Globe,
  wind: Wind, 'layout-grid': LayoutGrid, server: Server, route: Route,
  terminal: Terminal, shield: Shield, 'flask-conical': FlaskConical, plug: Plug,
  database: Database, table: Table, 'hard-drive': HardDrive, zap: Zap,
  brain: Brain, eye: Eye, 'chart-bar': BarChart3, 'message-square': MessageSquare,
  'git-branch': GitBranch, github: Code, container: Container, cloud: Cloud,
  monitor: Monitor,
};

const categoryIcons: Record<string, LucideIcon> = {
  Frontend: Code,
  Backend: Server,
  Database: Database,
  'AI/ML': Brain,
  'Tools & Platforms': Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredCategories: SkillCategory[] = activeCategory === 'All'
    ? skillCategories
    : skillCategories.filter(c => c.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Technical Skills" subtitle="What I Know" />

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['All', ...skillCategories.map(c => c.category)].map((cat) => (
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

        {/* Skills grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCategories.map((category, catIdx) => {
            const CategoryIcon = categoryIcons[category.category] || Code;
            return (
              <GlassCard key={category.category} delay={catIdx * 0.1} className="p-6">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary-500/20 to-cyan-500/20 border border-primary-500/20">
                      <CategoryIcon size={22} className="text-primary-400" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white">{category.category}</h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, skillIdx) => {
                      const SkillIcon = iconMap[skill.icon] || Code;
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: skillIdx * 0.05 }}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2">
                              <SkillIcon size={14} className="text-dark-400" />
                              <span className="text-sm text-dark-200 font-medium">{skill.name}</span>
                            </div>
                            <span className="text-xs font-mono text-primary-400">{skill.level}%</span>
                          </div>
                          <div className="h-1.5 bg-dark-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: skillIdx * 0.1, ease: 'easeOut' }}
                              className="h-full rounded-full bg-gradient-to-r from-primary-500 to-cyan-500"
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
