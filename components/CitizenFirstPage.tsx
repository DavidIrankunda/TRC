'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  Users, MapPin, CheckCircle, Shield, Heart, Flag, Trophy, Scale, MessageSquare, Quote
} from 'lucide-react';

const COMMUNITY_PROGRAMS = [
  {
    name: 'Single Mother & Family Support',
    sub: 'Family Wellbeing',
    desc: 'Bringing practical assistance, tailoring vocational preparation, and small trade micro-grants to vulnerable mothers.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740271/Goshen23.41.16_ebaczx.jpg',
    stats: { primary: 'Community Level', focus: 'Grants & Vocational Skills' }
  },
  {
    name: 'Home & Housing Support',
    sub: 'Community Care',
    desc: 'Constructing and restoring homes for vulnerable families experiencing housing insecurity.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781523214/support_rf0xwp.jpg',
    stats: { primary: 'Rural Sectors', focus: 'Safe Housing' }
  },
  {
    name: 'Child Health & Nutrition',
    sub: 'Ejo Heza Initiative',
    desc: 'Addressing child nutrition through regular wellness distributions, health checks, and nutritional guidance.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg',
    stats: { primary: 'Early Childhood', focus: 'Health & Nutrition' }
  },
  {
    name: 'Elderly Compassion & Wellness',
    sub: 'Care Services',
    desc: 'Providing regular food support, medical checkups, and companionship for isolated elderly citizens.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.44.22_mwpt2c.jpg',
    stats: { primary: 'Village Level', focus: 'Eldercare Relief' }
  },
  {
    name: 'Family Strengthening & Counseling',
    sub: 'Marital & Family Seminars',
    desc: 'Counseling and workshops designed to foster healthy communication, conflict resolution, and stability in homes.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740268/Goshen17.20.08_ppspib.jpg',
    stats: { primary: 'Community Centers', focus: 'Family Harmony' }
  },
  {
    name: 'TRC Youth Athletic Club',
    sub: 'Sports & Mentorship',
    desc: 'Engaging youth through athletic training, sportsmanship, and character mentoring to build healthy habits.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1782829995/fcgoshen_tcpzj5.jpg',
    stats: { primary: 'Youth Sports', focus: 'Physical Training' }
  }
];

export default function CitizenFirstPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-24 text-[#1E293B]">
      
      {/* Hero */}
      <div className="relative h-[60vh] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.42.01_cchqsy.jpg"
          alt="Body as God's Temple - Community Wellbeing"
          fill
          priority
          className="object-cover object-center opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-[#0E3975]/80 to-[#0E3975]/40 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-6">
          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest block font-bold bg-white/10 px-4 py-1 rounded-full w-fit mx-auto border border-white/15">
            TRC Department
          </span>
          <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white">
            Body as God&apos;s Temple
          </h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/90 max-w-2xl mx-auto mt-4 leading-relaxed font-sans">
            Promoting health, compassion, and community wellbeing by honoring our bodies as temples of the Holy Spirit.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 text-left">
        
        {/* Philosophy */}
        <section className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
                Community Wellbeing
              </span>
              <h2 className="text-3xl font-display font-bold text-[#0E3975]">Honoring God Through Health</h2>
              <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light">
                Scripture teaches that our bodies are temples of the Holy Spirit. The Return Celebration serves communities through holistic health initiatives, sanitation support, nutrition, elderly care, and family counseling.
              </p>
              <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light">
                By caring for physical health and social stability, TRC creates an environment where individuals and families can thrive spiritually and emotionally.
              </p>
            </div>
            <div className="lg:col-span-6 relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-neutral-200">
              <Image
                src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740268/Goshen17.20.08_ppspib.jpg"
                alt="Community members gathered"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Programs */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Outreach
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Department Programs</h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-3 font-light leading-relaxed">
              Serving families, mothers, elderly citizens, and youth through health and care initiatives.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {COMMUNITY_PROGRAMS.map((prog, idx) => (
              <motion.div
                key={prog.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white rounded-[32px] overflow-hidden border border-neutral-200/80 hover:border-[#0E3975]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] bg-[#0E3975]">
                  <Image
                    src={prog.image}
                    alt={prog.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#0E3975]/90 backdrop-blur-md text-white text-[10px] font-mono px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#EAF2FC]" />
                    <span>{prog.stats.primary}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono tracking-wider text-[#0E3975] uppercase font-bold block">
                      {prog.sub}
                    </span>
                    <h3 className="text-lg sm:text-xl font-display font-bold text-[#0E3975] leading-tight">
                      {prog.name}
                    </h3>
                    <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed">
                      {prog.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center gap-2 text-xs font-mono font-medium text-[#0E3975]">
                    <span className="px-2.5 py-1 rounded-full bg-[#EAF2FC] text-[#0E3975] border border-[#0E3975]/15 text-[10px] font-bold">
                      Focus: {prog.stats.focus}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Support CTA */}
        <section className="bg-[#0E3975] text-white rounded-[32px] p-8 sm:p-12 text-center shadow-2xl max-w-4xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 space-y-4">
            <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block">Health & Compassion</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">Partner With Health Initiatives</h2>
            <p className="text-[#EAF2FC]/90 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-sans font-light">
              Your partnership supports nutrition distribution, health checks, housing care, and family counseling across communities.
            </p>

            <div className="pt-4 flex justify-center">
              <button 
                onClick={() => {
                  const cBtn = document.querySelector('[id="partner-btn"]');
                  if (cBtn) (cBtn as HTMLElement).click();
                }} 
                className="inline-flex items-center gap-2 bg-[#EAF2FC] hover:bg-white text-[#0E3975] font-bold px-8 py-4 rounded-full text-sm shadow-md transition-all hover:scale-[1.03] cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-[#0E3975]" />
                <span>Partner With TRC</span>
              </button>
            </div>
          </div>
        </section>

      </div>

    </div>
  );
}
