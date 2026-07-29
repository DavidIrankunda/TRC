'use client';

import { motion } from 'motion/react';
import { Target, Compass, HeartHandshake, Sparkles } from 'lucide-react';

const CARDS = [
  {
    title: 'Mission',
    icon: Compass,
    heading: 'Our Mission',
    text: "Returning people to God's agenda.",
    description: 'Restoring individuals into a vibrant relationship with Christ and empowering them through discipleship, education, economic opportunities, and healthy living.',
    badge: 'God\'s Agenda',
    color: 'bg-[#0E3975] text-white shadow-xl border border-[#0E3975]/20'
  },
  {
    title: 'Vision',
    icon: Target,
    heading: 'Our Vision',
    text: 'Raising a generation that knows God and walks in His word.',
    description: 'We envision communities transformed by divine wisdom, where restored individuals live out God’s intent in every aspect of family, career, and society.',
    badge: 'Transformed Lives',
    color: 'bg-[#EAF2FC] text-[#0E3975] shadow-lg border border-[#0E3975]/15'
  }
];

export default function MissionVision() {
  return (
    <section id="mission-vision" className="relative py-20 sm:py-28 bg-white overflow-hidden scroll-mt-20">
      {/* Background ambient accents */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#EAF2FC]/30 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#0E3975_0.5px,transparent_0.5px)] [background-size:20px_20px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Welcome Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold block mb-3 bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/10">
            Welcome To TRC
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0E3975] tracking-tight mb-6">
            Returning People To God&apos;s Agenda
          </h2>
          <p className="text-[#1E293B]/80 text-base sm:text-lg font-light leading-relaxed">
            The Return Celebration exists to help people encounter Christ, grow spiritually, develop economically, receive quality education and live transformed lives.
          </p>
        </div>

        {/* Double Mission-Vision Card Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isDark = card.color.includes('bg-[#0E3975]');
            
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`relative overflow-hidden rounded-3xl p-8 sm:p-12 ${card.color} transition-all duration-300 flex flex-col justify-between group hover:scale-[1.01]`}
              >
                <div>
                  {/* Badge & Icon Header */}
                  <div className="flex items-center justify-between mb-8">
                    <span className={`text-xs uppercase font-mono tracking-widest px-3 py-1 rounded-full border ${
                      isDark ? 'text-[#EAF2FC] bg-white/10 border-white/20' : 'text-[#0E3975] bg-[#0E3975]/10 border-[#0E3975]/20 font-bold'
                    }`}>
                      {card.badge}
                    </span>
                    <div className={`p-3 rounded-2xl ${
                      isDark ? 'bg-white/10 text-[#EAF2FC]' : 'bg-[#0E3975] text-white'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Core Text */}
                  <h3 className={`text-2xl sm:text-3xl font-display font-bold mb-4 leading-tight ${
                    isDark ? 'text-white' : 'text-[#0E3975]'
                  }`}>
                    {card.heading}
                  </h3>
                  
                  <p className={`text-xl sm:text-2xl font-display font-medium italic mb-6 leading-snug ${
                    isDark ? 'text-[#EAF2FC]' : 'text-[#0E3975]'
                  }`}>
                    &ldquo;{card.text}&rdquo;
                  </p>
                </div>

                <p className={`text-sm sm:text-base font-light leading-relaxed mt-2 ${
                  isDark ? 'text-white/80' : 'text-[#1E293B]/80'
                }`}>
                  {card.description}
                </p>

                {/* Corner detail number */}
                <span className={`text-[100px] font-display font-bold absolute bottom-[-30px] right-2 select-none pointer-events-none opacity-5 ${
                  isDark ? 'text-white' : 'text-[#0E3975]'
                }`}>
                  0{idx + 1}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
