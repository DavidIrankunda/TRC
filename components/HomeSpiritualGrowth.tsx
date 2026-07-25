'use client';

import { motion } from 'motion/react';
import { 
  Shield, BookOpen, UserCheck, Compass, Heart, Flame
} from 'lucide-react';

const SPIRITUAL_PROGRAMS = [
  {
    title: "TRC Fellowship Assemblies",
    description: "A discipleship and worship fellowship movement promoting spiritual growth and Christian unity.",
    icon: Flame
  },
  {
    title: "Discipleship & Character Training",
    description: "Equipping youth and adults in biblical foundations, moral integrity, and servant leadership.",
    icon: BookOpen
  },
  {
    title: "Weekly Bible Study Groups",
    description: "Community-based small groups encouraging Scripture study, prayer, and mutual fellowship.",
    icon: Compass
  },
  {
    title: "Leadership Mentorship",
    description: "Equipping community shepherds and church leaders through discipleship and networking.",
    icon: UserCheck
  },
  {
    title: "Youth Character & Purity",
    description: "Guiding young people in godly relationships, moral focus, and clear life purpose.",
    icon: Shield
  },
  {
    title: "Next-Gen Bible Learning",
    description: "A children\'s discipleship program focused on Scripture memorization and creative Bible lessons.",
    icon: Heart
  }
];

export default function HomeSpiritualGrowth() {
  return (
    <section id="spiritual-growth-section" className="py-24 bg-white relative overflow-hidden border-t border-neutral-100 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Fellowship Department
          </span>
          
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight">
            Spiritual Discipleship
          </h2>
          
          <p className="text-xs sm:text-sm text-[#64748B] font-light mt-3 leading-relaxed">
            Building faith, spiritual discipleship, and godly leadership for lasting community transformation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SPIRITUAL_PROGRAMS.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative bg-[#FAF9F6] hover:bg-white border border-neutral-200/80 hover:border-[#0E3975]/30 rounded-[24px] p-6 lg:p-8 transition-all duration-300 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 rounded-2xl w-fit mb-6 bg-[#EAF2FC] text-[#0E3975] border border-[#0E3975]/15">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-display font-bold text-[#0E3975]">
                    {prog.title}
                  </h3>
                  
                  <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed mt-2.5">
                    {prog.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
