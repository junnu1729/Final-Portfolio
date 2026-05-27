import { Globe, Layers, Brain, PenTool, Settings, type LucideIcon } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { services } from '../../data/content';

const iconMap: Record<string, LucideIcon> = {
  globe: Globe,
  layers: Layers,
  brain: Brain,
  'pen-tool': PenTool,
  settings: Settings,
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="What I Offer" subtitle="Services" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <GlassCard key={service.id} delay={i * 0.1} className="p-6 group" hover={true}>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/20 to-cyan-500/20 border border-primary-500/20 flex items-center justify-center mb-5 group-hover:border-primary-400/40 transition-colors">
                    <Icon size={26} className="text-primary-400" />
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-dark-400 text-sm mb-5 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-dark-300 text-sm"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
