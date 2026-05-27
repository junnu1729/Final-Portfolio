import { motion } from 'framer-motion';
import { useScroll } from '../../context/ScrollContext';

export default function ScrollProgress() {
  const { scrollProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-cyan-500 to-accent-500 z-[100] origin-left"
      style={{ scaleX: scrollProgress }}
    />
  );
}
