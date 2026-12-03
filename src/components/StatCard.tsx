import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type StatCardProps = {
  label: string;
  value: number;
  suffix: string;
  delta: number;
  tone: string;
  delay?: number;
};

const toneMap: Record<string, string> = {
  green: 'from-[#0A7A4B] to-[#40E0D0]',
  blue: 'from-[#007BFF] to-[#40E0D0]',
  teal: 'from-[#40E0D0] to-[#0A7A4B]',
  purple: 'from-[#7B1FA2] to-[#007BFF]',
};

const StatCard: React.FC<StatCardProps> = ({ label, value, suffix, delta, tone, delay = 0 }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame = 0;
    const total = 36;
    const tick = () => {
      frame += 1;
      const progress = Math.min(frame / total, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [value]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative overflow-hidden rounded-[28px] bg-white border border-[#D7E8DE] p-5 sm:p-6 shadow-[0_18px_50px_rgba(11,31,23,0.06)]"
    >
      <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${toneMap[tone]} opacity-20 blur-2xl`} />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-xs sm:text-sm font-medium text-[#5B7368]">{label}</p>
          <p className="mt-2 font-[Syne] text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F17]">
            {display.toLocaleString('fr-FR')}
            {suffix}
          </p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold text-white bg-gradient-to-r ${toneMap[tone]}`}>
          +{delta}%
        </span>
      </div>
      <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-[#E8F3EC]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(delta * 5, 100)}%` }}
          transition={{ delay: delay + 0.2, duration: 0.9 }}
          className={`h-full rounded-full bg-gradient-to-r ${toneMap[tone]}`}
        />
      </div>
    </motion.article>
  );
};

export default StatCard;
