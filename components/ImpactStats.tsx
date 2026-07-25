'use client';

import { motion } from 'motion/react';
import { Award, Compass, Heart, Users2, Landmark } from 'lucide-react';

const STATS = [
  {
    icon: Users2,
    count: '1,200+',
    label: 'Discipled Members',
    sub: 'Fellowship & spiritual growth'
  },
  {
    icon: Award,
    count: '450+',
    label: 'Students Supported',
    sub: 'Tuition and learning materials'
  },
  {
    icon: Compass,
    count: '350+',
    label: 'Families Empowered',
    sub: 'Savings circles and seed capital'
  },
  {
    icon: Landmark,
    count: '800+',
    label: 'Families Reached',
    sub: 'Health, nutrition and eldercare'
  },
  {
    icon: Heart,
    count: '4',
    label: 'Core Departments',
    sub: 'Fellowship, Education, Economic, Health'
  }
];

export default function ImpactStats() {
  return (
    <section id="impact-stats" className="py-20 bg-[#0E3975] text-white relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner with Title and Action highlights */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[#EAF2FC] font-mono text-xs tracking-widest uppercase font-bold block mb-2 bg-white/10 px-3 py-1 rounded-full w-fit mx-auto border border-white/15">
            Our Footprint
          </span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Restoration Across Communities
          </h2>
          <p className="text-[#EAF2FC]/80 font-light text-xs sm:text-sm mt-3">
            Every statistic represents a discipled believer, an educated student, an empowered family, or a restored home.
          </p>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-5 sm:p-6 text-center hover:bg-white/20 shadow-lg transition-all duration-350 group"
              >
                <div className="p-2.5 bg-[#EAF2FC] text-[#0E3975] rounded-xl w-fit mx-auto mb-4">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mb-2">
                  {stat.count}
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#EAF2FC] font-display">
                  {stat.label}
                </div>
                <p className="text-[10px] text-[#EAF2FC]/80 font-light mt-1.5 leading-snug">
                  {stat.sub}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
