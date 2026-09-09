'use client';

import { motion } from 'motion/react';
import { Home, Trophy, Coins, Users2, Landmark, CheckCircle, Quote } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Home,
    title: 'Spiritual Discipleship & Care',
    subtitle: 'Fellowship Ministry',
    desc: 'Guiding individuals into deep spiritual renewal, regular scripture study, and prayer groups that build lasting faith.',
    stat: '1,200+ Discipled'
  },
  {
    icon: Trophy,
    title: 'Knowledge & Academic Values',
    subtitle: 'Education Ministry',
    desc: 'Empowering children and youth with literacy, tuition support, digital skills, and character mentorship.',
    stat: '450+ Students Supported'
  },
  {
    icon: Coins,
    title: 'Family Micro-Savings & Trade',
    subtitle: 'Economic Development Ministry',
    desc: 'Forming local savings circles and supplying seed capital to help households achieve financial self-reliance.',
    stat: '350+ Families Empowered'
  },
  {
    icon: Users2,
    title: 'Health, Care & Elder Outreach',
    subtitle: 'Body as God\'s Temple Ministry',
    desc: 'Promoting community wellbeing through health outreach, elderly assistance, nutrition care, and family counseling.',
    stat: '800+ Families Reached'
  }
];

export default function CommunityTransformation() {
  return (
    <section id="community-transformation" className="py-24 bg-white relative scroll-mt-20 text-left">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EAF2FC]/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Grid Header and Text */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
              Holistic Impact
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight leading-tight">
              Transforming Communities Through Four Core Ministries
            </h2>
            <p className="text-[#475569] font-light leading-relaxed text-sm sm:text-base">
              True Christian service manifests in holistic renewal. The Return Celebration (TRC) brings transformation across spiritual fellowship, education, family economics, and body wellbeing.
            </p>
          </div>
          <div className="lg:col-span-5 bg-[#EAF2FC]/60 rounded-3xl p-6 border border-[#0E3975]/15 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Quote className="w-5 h-5 text-[#0E3975]" />
              <span className="font-mono text-xs font-bold uppercase text-[#0E3975]">Luke 15:24</span>
            </div>
            <p className="text-xs sm:text-sm font-serif italic text-[#0E3975] leading-relaxed">
              &ldquo;For this son of mine was dead and is alive again; he was lost and is found.&rdquo;
            </p>
            <p className="text-[11px] font-mono font-bold text-[#0E3975] uppercase">
              Because Every Return Deserves A Celebration
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-[32px] p-8 border border-neutral-200/80 hover:border-[#0E3975]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-xl group-hover:bg-[#0E3975] group-hover:text-white transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold bg-[#EAF2FC] text-[#0E3975] px-3 py-1.5 rounded-full uppercase tracking-widest border border-[#0E3975]/15">
                      {item.stat}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#64748B] block mb-1 font-bold">
                    {item.subtitle}
                  </span>
                  <h3 className="text-xl font-display font-bold text-[#0E3975] mb-3 group-hover:text-[#082652] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center justify-between text-xs text-[#64748B]">
                  <span className="flex items-center gap-1.5 text-[#64748B] font-medium">
                    <CheckCircle className="w-3.5 h-3.5 text-[#0E3975]" /> Active Ministry Scope
                  </span>
                  <span className="font-mono text-[10px] tracking-widest uppercase font-bold text-[#0E3975]">
                    TRC Initiative
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
