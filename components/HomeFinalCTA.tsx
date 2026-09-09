'use client';

import { motion } from 'motion/react';
import { Heart, ArrowRight } from 'lucide-react';

interface HomeFinalCTAProps {
  onPartnerClick: () => void;
  onExploreClick: () => void;
}

export default function HomeFinalCTA({ onPartnerClick, onExploreClick }: HomeFinalCTAProps) {
  return (
    <section id="final-cta" className="py-28 bg-[#0E3975] text-white relative overflow-hidden text-left border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-8">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto w-14 h-14 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white shadow-2xl"
        >
          <Heart className="w-6 h-6 fill-[#EAF2FC] text-[#0E3975]" />
        </motion.div>

        <span className="text-[10px] tracking-widest font-mono text-[#EAF2FC] uppercase font-bold block bg-white/10 px-3 py-1 rounded-full w-fit mx-auto border border-white/15">
          Because Every Return Deserves A Celebration
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]"
        >
          Join Us in Restoring Lives &amp; <br />
          Empowering Communities <br />
          <span className="text-[#EAF2FC] italic font-serif">Through Faith &amp; Action.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[#EAF2FC]/90 font-light text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed"
        >
          Your partnership supports spiritual discipleship, student education, family economic self-reliance, and community health. Together, we celebrate every life restored.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
        >
          <button
            onClick={onPartnerClick}
            className="bg-[#EAF2FC] hover:bg-white text-[#0E3975] font-bold px-8 py-4 rounded-full flex items-center gap-2 text-sm shadow-xl hover:scale-[1.02] transition-all cursor-pointer group"
          >
            <Heart className="w-4 h-4 text-[#0E3975] fill-[#0E3975]" />
            <span>Partner With TRC</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreClick}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-full flex items-center gap-2 text-sm transition-all cursor-pointer"
          >
            <span>Learn More About Us</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
