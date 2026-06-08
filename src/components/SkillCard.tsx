'use client';

import { motion } from 'framer-motion';

interface SkillCardProps {
  skill: string;
  index: number;
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      className="p-6 glass rounded-lg border border-white/10 hover:border-accent-blue/50 group cursor-pointer transition-smooth"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -5, borderColor: 'rgb(96, 165, 250)' }}
      viewport={{ once: true }}
    >
      <div className="flex items-center gap-3">
        <motion.div
          className="w-2 h-2 bg-accent-blue rounded-full"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5 }}
        />
        <span className="text-white font-semibold group-hover:text-accent-blue transition-smooth">
          {skill}
        </span>
      </div>
    </motion.div>
  );
}
