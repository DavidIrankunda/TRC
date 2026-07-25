'use client';

import { motion } from 'motion/react';
import { 
  Heart, 
  Home, 
  Coins, 
  HeartHandshake, 
  ShieldCheck, 
  Trophy, 
  Smile
} from 'lucide-react';

const COMMUNITY_PROGRAMS = [
  {
    title: "Single Mother & Family Support",
    description: "Supports young mothers through tailoring courses, emotional care, and seed micro-grants.",
    icon: Heart
  },
  {
    title: "Home & Shelter Care",
    description: "Constructs and restores homes for vulnerable families experiencing housing insecurity.",
    icon: Home
  },
  {
    title: "Child Health & Nutrition",
    description: "Promotes early childhood health through regular nutrition distribution and wellness guidance.",
    icon: Coins
  },
  {
    title: "Eldercare Relief",
    description: "Provides regular food supplies, hygiene support, and companionship for isolated elders.",
    icon: HeartHandshake
  },
  {
    title: "Strong Family Strong Nation",
    description: "Promotes domestic stability through family counseling and conflict resolution.",
    icon: ShieldCheck
  },
  {
    title: "TRC Youth Athletics",
    description: "Engages youth in athletic discipline, sportsmanship, and character development.",
    icon: Trophy
  }
];

export default function HomeCitizenFirst() {
  return (
    <section id="citizen-first-initiative" className="py-24 bg-white relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Body as God&apos;s Temple
          </span>
          
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight">
            Community Health & Wellbeing
          </h2>
          
          <p className="text-xs sm:text-sm text-[#64748B] font-light mt-3 leading-relaxed">
            Promoting physical health, family stability, housing care, and compassion across communities.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {COMMUNITY_PROGRAMS.map((prog, idx) => {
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
