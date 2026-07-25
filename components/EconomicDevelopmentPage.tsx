'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  Landmark, Coins, GraduationCap, MapPin, 
  CheckCircle, Briefcase, Heart, Quote
} from 'lucide-react';

const ECONOMIC_PROGRAMS = [
  {
    name: 'TRC Seed & Investment Fund',
    sub: 'Capital & Micro-Grants',
    desc: 'An empowerment-focused micro-grant initiative providing initial capital, financial coaching, and business mentorship to local entrepreneurs and family ventures.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740267/Goshen17.14.40_yjn0he.jpg',
    stats: { primary: 'Community Level', focus: 'Capital & Mentorship' }
  },
  {
    name: 'TRC Community Savings Circles',
    sub: 'Self-Reliant Cooperatives',
    desc: 'Grassroots savings collectives that assist households in pooling resources, building emergency reserves, and providing low-interest loans with transparent accountability.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1782833572/savingGroup_deoi8z.jpg',
    stats: { primary: 'Rural Sectors', focus: 'Financial Literacy' }
  },
  {
    name: 'Vocational & Entrepreneurship Training',
    sub: 'Skill Development',
    desc: 'Practical business management workshops teaching bookkeeping, marketing, customer care, and Christian business ethics to aspiring store owners.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1782833408/businessclass_nfc4l3.jpg',
    stats: { primary: 'Training Centers', focus: 'Business Stewardship' }
  },
  {
    name: 'Women & Family Empowerment',
    sub: 'Self-Sufficiency & Commerce',
    desc: 'Supporting widows, single mothers, and vulnerable guardians through livestock gifts, tailoring vocational courses, and small trade cooperatives.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259681/Ruth_GoshenMission_ljq9xe.jpg',
    stats: { primary: 'Family Circles', focus: 'Commerce & Crafts' }
  }
];

const IMPACT_METRICS = [
  {
    metric: '350+',
    label: 'Mothers & Families Supported',
    desc: 'Guardians transitioned into sustainable trade, livestock rearing, and commerce.'
  },
  {
    metric: '30+',
    label: 'Active Savings Circles',
    desc: 'Community-governed savings groups operating with audited records and shared trust.'
  },
  {
    metric: '100+',
    label: 'Micro Ventures Launched',
    desc: 'Small retail and agricultural enterprises established with TRC seed support.'
  },
  {
    metric: '100%',
    label: 'Dignity Goal',
    desc: 'Enabling every family to experience the dignity of financial self-reliance under God.'
  }
];

export default function EconomicDevelopmentPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-24 text-[#1E293B]">
      
      {/* Hero */}
      <div className="relative h-[60vh] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.36.49_u3dgnq.jpg"
          alt="TRC Economic Development Department"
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
            Economic Development
          </h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/90 max-w-2xl mx-auto mt-4 leading-relaxed font-sans">
            Breaking cycles of dependency by establishing community savings circles, vocational training, and family micro-business seed support.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 text-left">
        
        {/* Economic Philosophy */}
        <section className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
                Empowerment
              </span>
              <h2 className="text-3xl font-display font-bold text-[#0E3975]">Our Economic Approach</h2>
              <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light">
                At The Return Celebration, we believe true economic development restores dignity. Rather than fostering dependency through temporary aid, our programs equip families with practical skills, saving habits, and seed capital.
              </p>
              <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light">
                By strengthening local savings unions, providing livestock, and facilitating small business mentorship, TRC enables households to build self-reliant futures for their children.
              </p>
            </div>
            <div className="lg:col-span-6 relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-neutral-200">
              <Image
                src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/gosheCommityImageTogether_ruqudi.jpg"
                alt="Community savings group"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Core Initiatives */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Initiatives
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Department Programs</h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-3 font-light leading-relaxed">
              Resilient networks and seed support generating sustainable family prosperity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {ECONOMIC_PROGRAMS.map((prog, idx) => (
              <motion.div
                key={prog.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-[32px] overflow-hidden border border-neutral-200/80 hover:border-[#0E3975]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] bg-[#0E3975]">
                  <Image
                    src={prog.image}
                    alt={prog.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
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

        {/* Impact Metrics */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Metrics
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Empowerment Outcomes</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_METRICS.map((step) => (
              <div key={step.metric} className="bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm hover:border-[#0E3975]/25 transition-all">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-4xl font-display font-bold text-[#0E3975]">{step.metric}</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0E3975]" />
                </div>
                <h4 className="font-display font-bold text-[#0E3975] text-base mb-2">{step.label}</h4>
                <p className="text-[#64748B] text-xs leading-relaxed font-light font-sans">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-[#0E3975] text-white rounded-[32px] p-8 sm:p-12 text-center shadow-2xl max-w-4xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 space-y-4">
            <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block">Support Economic Development</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">Invest In Family Self-Reliance</h2>
            <p className="text-[#EAF2FC]/90 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-sans font-light">
              Partner with TRC to expand micro-grants and vocational skills workshops that enable families to flourish independently.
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
