
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Zap, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative px-6 pt-12 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Animated 7 Slot Counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 mb-8 glass px-4 py-2 rounded-full border-blue-500/20"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              backgroundColor: ['rgba(30, 58, 138, 0.5)', 'rgba(212, 175, 55, 0.5)', 'rgba(30, 58, 138, 0.5)'] 
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-3 h-3 rounded-full"
          />
          <span className="text-sm font-semibold tracking-wide text-blue-300">
            URGENT: ONLY <span className="text-[#d4af37] font-extrabold text-lg">7 SLOTS</span> REMAINING THIS WEEK
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1] mb-6"
        >
          Stop Settling for a Website. <br />
          <span className="gold-gradient">Start Scaling a local Brand.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed"
        >
          ApexAgencyUI specializes in hyper-local SEO dominance and local market expansion. 
          We don't just design; <span className="text-white font-medium">we engineer revenue.</span>
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a 
            href="#apply" 
            className="group px-8 py-5 bg-blue-700 hover:bg-blue-600 text-white rounded-2xl text-lg font-bold transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-900/30"
          >
            Claim Your Free Site
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#services" 
            className="px-8 py-5 glass hover:bg-white/10 text-white rounded-2xl text-lg font-bold transition-all border border-white/10 flex items-center justify-center gap-2"
          >
            Our Strategy
          </a>
        </motion.div>

        {/* Social Proof */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale"
        >
          <span className="font-bold text-2xl tracking-widest uppercase">Forbes</span>
          <span className="font-bold text-2xl tracking-widest uppercase">TechCrunch</span>
          <span className="font-bold text-2xl tracking-widest uppercase">Wired</span>
          <span className="font-bold text-2xl tracking-widest uppercase">Bloomberg</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
