'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

interface StatCardProps {
  stat: {
    value: string;
    label: string;
  };
  index: number;
}

export default function StatCard({ stat, index }: StatCardProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (inView && !isAnimating) {
      setIsAnimating(true);
    }
  }, [inView, isAnimating]);

  return (
    <motion.div
      ref={ref}
      className="p-6 glass rounded-xl border border-white/10 hover:border-accent-blue/30 transition-smooth"
      initial={{ opacity: 0, y: 20 }}
      animate={isAnimating ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <motion.div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
        {stat.value}
      </motion.div>
      <div className="text-white/60 text-sm font-medium">{stat.label}</div>
    </motion.div>
  );
}
