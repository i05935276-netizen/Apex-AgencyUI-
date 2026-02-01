
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Our Work', href: '#work' },
    { label: 'Apply Now', href: '#apply' },
  ];

  return (
    <nav className="relative z-40 w-full px-6 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-4 rounded-2xl border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-900 rounded-lg flex items-center justify-center border border-white/10">
            <span className="font-bold text-lg text-white">A</span>
          </div>
          <span className="text-xl font-bold tracking-tighter">ApexAgency<span className="text-blue-500">UI</span></span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#apply" 
            className="px-5 py-2 bg-blue-700 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
          >
            Claim Free Site
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 glass p-6 rounded-2xl md:hidden border border-white/10 z-50"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href} 
                  className="text-lg font-medium text-gray-300"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a 
                href="#apply" 
                className="w-full text-center px-5 py-3 bg-blue-700 text-white rounded-xl font-semibold mt-2"
                onClick={() => setIsOpen(false)}
              >
                Claim Free Site
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
