
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  MapPin, 
  Rocket, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  ChevronRight,
  Menu,
  X,
  Clock,
  CheckCircle2
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import LeadForm from './components/LeadForm';
import StickyBanner from './components/StickyBanner';
import MeshBackground from './components/MeshBackground';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen selection:bg-blue-900/50 selection:text-gold-400">
      <MeshBackground />
      <StickyBanner />
      
      <div className="relative z-10">
        <Navbar />
        
        <main>
          <Hero />
          
          <section id="services" className="py-24 px-6">
            <Services />
          </section>

          <section id="apply" className="py-24 px-6 bg-gradient-to-b from-transparent to-blue-950/20">
            <LeadForm />
          </section>
        </main>

        <footer className="py-12 px-6 border-t border-white/5 glass">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-900 rounded-lg flex items-center justify-center border border-white/10">
                <span className="font-bold text-xl text-white">A</span>
              </div>
              <span className="text-xl font-bold tracking-tighter">ApexAgency<span className="text-blue-500">UI</span></span>
            </div>
            
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} ApexAgencyUI. Engineered for local dominance.
            </p>
            
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
