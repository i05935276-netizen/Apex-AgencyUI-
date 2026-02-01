
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, AlertCircle, Clock, ShieldCheck } from 'lucide-react';

const LeadForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-5 gap-12 items-center">
        {/* Urgency Sidebar */}
        <div className="md:col-span-2 order-2 md:order-1">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 gold-gradient uppercase">Why the 7 slots?</h3>
              <p className="text-gray-400 leading-relaxed">
                To maintain our high standards of quality and ensure every "Free Growth Site" delivers massive ROI, we strictly limit our intake to 7 businesses per week.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 text-blue-500"><ShieldCheck size={20} /></div>
                <p className="text-sm text-gray-300"><span className="text-white font-bold">Verified Guarantee:</span> No credit card required. No monthly maintenance traps.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 text-blue-500"><Clock size={20} /></div>
                <p className="text-sm text-gray-300"><span className="text-white font-bold">Fast Turnaround:</span> Your engine for growth ready in 7-10 business days.</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-blue-500/30 bg-blue-500/10">
               <div className="flex items-center gap-3 mb-2">
                 <AlertCircle className="text-[#d4af37]" size={20} />
                 <span className="text-sm font-bold text-white uppercase tracking-wider">Current Availability</span>
               </div>
               <div className="flex items-baseline gap-2">
                 <span className="text-4xl font-black text-white">4</span>
                 <span className="text-gray-400 text-sm font-medium">Out of 7 spots left for March</span>
               </div>
               <div className="w-full bg-white/10 h-2 mt-4 rounded-full overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   whileInView={{ width: '57%' }}
                   className="h-full bg-blue-500"
                 />
               </div>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="md:col-span-3 order-1 md:order-2">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-10 rounded-[2.5rem] border border-white/10 blue-glow"
          >
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
                  <ShieldCheck className="text-green-500" size={40} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Application Received!</h3>
                <p className="text-gray-400">Our lead strategist will reach out via WhatsApp/Phone within the next 4 hours.</p>
              </div>
            ) : (
              <>
                <h3 className="text-3xl font-bold mb-2">Claim Your Free Growth Site</h3>
                <p className="text-gray-400 mb-8">Enter your details below to see if your business qualifies for our free building program.</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors text-white placeholder:text-gray-600"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Business Type</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Real Estate, HVAC, etc."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors text-white placeholder:text-gray-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">WhatsApp / Phone</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors text-white placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Why should we choose you?</label>
                    <textarea 
                      required
                      rows={3}
                      placeholder="Tell us about your growth goals..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors text-white placeholder:text-gray-600 resize-none"
                    />
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-blue-700 hover:bg-blue-600 disabled:opacity-50 text-white font-bold py-5 rounded-xl transition-all flex items-center justify-center gap-3 text-lg mt-4 shadow-xl shadow-blue-900/40"
                  >
                    {isSubmitting ? (
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                      />
                    ) : (
                      <>
                        Secure My Spot Now
                        <Send size={20} />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-gray-500 uppercase tracking-widest mt-4">
                    Strictly 1 application per business entity.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LeadForm;
