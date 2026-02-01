
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe, CheckCircle2, Zap, Target, TrendingUp } from 'lucide-react';

const Services: React.FC = () => {
  const localFeatures = [
    "Google Maps GMB Optimization",
    "Hyper-Local Keyword Domination",
    "Lead Generation funnels",
    "Citation management & Local PR"
  ];

  const globalFeatures = [
    "Next.js High-Speed Infrastructure",
    "Multi-Language SEO Ready",
    "International Brand Architecture",
    "Edge-Delivery Global CDN"
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 uppercase">
          How we help <span className="text-blue-500">local business</span> to grow.
        </h2>
        <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Dominating Locally */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass p-8 md:p-12 rounded-[2rem] border-white/5 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <MapPin size={120} />
          </div>
          
          <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/30">
            <MapPin className="text-blue-500" size={28} />
          </div>

          <h3 className="text-3xl font-bold mb-4">Dominating Locally</h3>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Own your territory. We engineer your digital presence to be the #1 choice for every local search, ensuring you're seen where it matters most: Google Maps and local listings.
          </p>

          <ul className="space-y-4">
            {localFeatures.map((f) => (
              <li key={f} className="flex items-center gap-3 text-gray-200">
                <CheckCircle2 size={18} className="text-[#d4af37]" />
                <span className="font-medium">{f}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Expanding Globally */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass p-8 md:p-12 rounded-[2rem] border-white/5 bg-gradient-to-br from-blue-900/5 to-transparent relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Globe size={120} />
          </div>

          <div className="w-14 h-14 bg-[#d4af37]/20 rounded-2xl flex items-center justify-center mb-8 border border-[#d4af37]/30">
            <Globe className="text-[#d4af37]" size={28} />
          </div>

          <h3 className="text-3xl font-bold mb-4">Expanding Globally</h3>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Transition from local favorite to international player. We build robust, lightning-fast platforms that scale across borders, languages, and cultures without missing a beat.
          </p>

          <ul className="space-y-4">
            {globalFeatures.map((f) => (
              <li key={f} className="flex items-center gap-3 text-gray-200">
                <CheckCircle2 size={18} className="text-blue-500" />
                <span className="font-medium">{f}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
