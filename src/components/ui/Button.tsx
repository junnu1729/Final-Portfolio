import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlowButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  href?: string;
  className?: string;
  icon?: ReactNode;
}

export default function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  className = '',
  icon,
}: GlowButtonProps) {
  const baseClasses = 'relative inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-300 overflow-hidden group';

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-400 hover:to-primary-500 shadow-lg shadow-primary-500/25',
    secondary: 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:from-cyan-400 hover:to-cyan-500 shadow-lg shadow-cyan-500/25',
    outline: 'border-2 border-primary-500/50 text-primary-400 hover:bg-primary-500/10 hover:border-primary-400',
  };

  const glowClass = variant === 'primary'
    ? 'before:absolute before:inset-0 before:bg-gradient-to-r before:from-primary-400 before:to-cyan-400 before:opacity-0 before:blur-xl before:transition-opacity before:duration-300 group-hover:before:opacity-30'
    : variant === 'secondary'
    ? 'before:absolute before:inset-0 before:bg-gradient-to-r before:from-cyan-400 before:to-primary-400 before:opacity-0 before:blur-xl before:transition-opacity before:duration-300 group-hover:before:opacity-30'
    : '';

  const Component = href ? 'a' : 'button';

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
      <Component
        href={href}
        onClick={onClick}
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${glowClass} ${className}`}
      >
        {icon && <span className="relative z-10">{icon}</span>}
        <span className="relative z-10">{children}</span>
        <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
      </Component>
    </motion.div>
  );
}
