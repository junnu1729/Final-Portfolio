import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  align?: 'center' | 'left';
}

export default function SectionHeading({ title, subtitle, align = 'center' }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';
  return (
    <div className={`mb-16 ${alignClass}`}>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3"
      >
        {subtitle}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl md:text-5xl font-display font-bold text-white"
      >
        {title.split(' ').map((word, i) => (
          <span key={i}>
            {i === title.split(' ').length - 1 ? (
              <span className="bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">{word}</span>
            ) : (
              word + ' '
            )}
          </span>
        ))}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: align === 'center' ? 1 : 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`h-1 mt-4 bg-gradient-to-r from-primary-500 to-cyan-500 rounded-full ${align === 'center' ? 'mx-auto' : ''}`}
        style={{ width: '80px', transformOrigin: align === 'center' ? 'center' : 'left' }}
      />
    </div>
  );
}
