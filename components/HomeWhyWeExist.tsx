'use client';

import { motion } from 'motion/react';
import { Quote, BookOpen, Sparkles } from 'lucide-react';

export default function HomeWhyWeExist() {
  return (
    <section id="our-foundation" className="py-24 bg-[#0E3975] text-white relative overflow-hidden text-center">
      {/* Visual background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#EAF2FC]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-8">
        
        {/* Foundation Icon Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto w-14 h-14 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center text-[#EAF2FC] shadow-xl backdrop-blur-md"
        >
          <BookOpen className="w-7 h-7 text-[#EAF2FC]" />
        </motion.div>

        {/* Section Title */}
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono tracking-widest text-[#EAF2FC] uppercase font-bold bg-white/10 px-4 py-1.5 rounded-full inline-block border border-white/15"
        >
          Our Foundation
        </motion.span>

        {/* Large Scripture Typography Quote */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-2xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-[#EAF2FC] leading-snug font-serif italic"
        >
          &ldquo;For this son of mine was dead and is alive again; he was lost and is found.&rsquo; So they began to celebrate.&rdquo;
        </motion.h2>

        {/* Scripture Reference */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center space-y-1 pt-2"
        >
          <span className="text-xl font-bold font-mono tracking-wider text-white">
            Luke 15:24
          </span>
          <span className="text-xs tracking-widest font-mono text-[#EAF2FC]/70 uppercase">
            The Word of God
          </span>
        </motion.div>

        {/* Core Mission Context */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#EAF2FC]/90 font-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed border-t border-white/15 pt-8"
        >
          At The Return Celebration, this scripture forms the cornerstone of our existence. Every person restored to God&apos;s purpose brings a cause for celebration in heaven and on earth.
        </motion.p>

      </div>
    </section>
  );
}
