
import React from 'react';
import { motion } from 'framer-motion';

const StickyBanner: React.FC = () => {
  return (
    <div className="w-full bg-[#d4af37] text-[#0a0a0c] py-2 px-4 sticky top-0 z-50 overflow-hidden shadow-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 md:gap-4">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="bg-black text-[#d4af37] text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap"
        >
          Limited Opportunity
        </motion.div>
        <p className="text-[11px] md:text-sm font-bold tracking-tight text-center">
          EXCLUSIVE: We are building 100% FREE websites for the first 7 businesses that apply this week. Zero catch—just growth.
        </p>
      </div>
    </div>
  );
};

export default StickyBanner;
