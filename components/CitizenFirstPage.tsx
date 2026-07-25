'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Shield, Sparkles, Heart, Compass, ArrowRight, CheckCircle2, Home, Trophy, Activity, Users } from 'lucide-react';

const TEMPLE_PROGRAMS = [
  {
    title: 'Nursing Home',
    badge: 'Elderly Care (70+ Years)',
    description: 'Providing compassionate care, dignity, companionship, and practical support for elderly people aged 70 years and above.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.44.22_mwpt2c.jpg',
    icon: Heart,
    highlights: ['Companionship & Care', 'Dignity for Elders 70+', 'Nutrition & Wellness', 'Community Support']
  },
  {
    title: 'Homes For Families',
    badge: 'Shelter & Restoration',
    description: 'Building safe and decent homes for vulnerable and homeless families, restoring dignity and creating hope for future generations.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781523214/support_rf0xwp.jpg',
    icon: Home,
    highlights: ['Safe Home Construction', 'Decent Living Conditions', 'Family Dignity', 'Generational Hope']
  },
  {
    title: 'TRC Youth Athletics & FC',
    badge: 'Sports Ministry & Youth',
    description: 'A football ministry developing physical fitness, discipline, teamwork, leadership and Christian character among young people.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1782829995/fcgoshen_tcpzj5.jpg',
    icon: Activity,
    highlights: ['Physical Fitness', 'Youth Discipline', 'Teamwork & Leadership', 'Christian Character']
  },
  {
    title: 'Gospel Cup',
    badge: 'Community Tournament',
    description: 'A community sports tournament promoting healthy living, unity, peacebuilding, youth engagement and sharing the Gospel.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.42.01_cchqsy.jpg',
    icon: Trophy,
    highlights: ['Healthy Living', 'Community Unity', 'Peacebuilding', 'Evangelism & Outreach']
  }
];

export default function CitizenFirstPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-20 text-left font-sans">
      
      {/* Hero Header */}
      <div className="relative h-[65vh] pt-24 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.44.22_mwpt2c.jpg"
          alt="Body As God's Temple - Caring for the Community"
          fill
          priority
          className="object-cover object-center opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975] via-[#0E3975]/60 to-transparent z-0" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/20 text-[#EAF2FC] text-xs font-mono font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#EAF2FC]" />
            <span>Genesis 1:29</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white leading-tight"
          >
            Body As God&apos;s Temple Department
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl font-light text-[#EAF2FC]/90 max-w-2xl mx-auto leading-relaxed"
          >
            Promoting healthy living, compassionate care, and community wellbeing by encouraging people to honour God through caring for their bodies and serving others.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Intro Section */}
        <section className="bg-white rounded-[32px] p-8 sm:p-14 border border-neutral-200/80 shadow-sm space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3.5 py-1 rounded-full w-fit border border-[#0E3975]/15">
                Department Overview
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] leading-tight">
                Caring For People With Dignity And Compassion
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-light font-sans">
                The Body As God&apos;s Temple Department focuses on practical care, health, dignity and community support while reflecting God&apos;s love.
              </p>
              <div className="p-4 bg-[#EAF2FC]/60 border border-[#0E3975]/15 rounded-2xl flex items-center gap-3">
                <Compass className="w-5 h-5 text-[#0E3975] shrink-0" />
                <p className="text-xs sm:text-sm font-semibold text-[#0E3975] font-display">
                  &ldquo;And God said, Behold, I have given you every herb bearing seed, which is upon the face of all the earth...&rdquo; — Genesis 1:29
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-square sm:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-md border border-neutral-200 bg-[#0E3975]">
              <Image
                src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781523214/support_rf0xwp.jpg"
                alt="Community housing and family support"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/60 via-transparent to-transparent" />
            </div>
          </div>
        </section>

        {/* Programs */}
        <section className="space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Core Initiatives
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Health &amp; Community Care Programs
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
              Serving the elderly, shelter support for vulnerable families, and youth sports outreach.
            </p>
          </div>

          <div className="space-y-16">
            {TEMPLE_PROGRAMS.map((prog, idx) => {
              const Icon = prog.icon;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={prog.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`bg-white rounded-[32px] overflow-hidden border border-neutral-200/80 shadow-sm p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    !isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`lg:col-span-6 relative aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#0E3975] shadow-md ${!isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <Image
                      src={prog.image}
                      alt={prog.title}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-neutral-200 text-[#0E3975] text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm">
                      <Icon className="w-4 h-4 text-[#0E3975]" />
                      <span>{prog.badge}</span>
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-6 text-left ${!isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-2xl w-fit border border-[#0E3975]/15">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975]">
                      {prog.title}
                    </h3>

                    <p className="text-[#475569] text-sm sm:text-base font-light leading-relaxed font-sans">
                      {prog.description}
                    </p>

                    <div className="pt-2 grid grid-cols-2 gap-2.5">
                      {prog.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs font-semibold text-[#0E3975] bg-[#FAF9F6] p-2.5 rounded-xl border border-neutral-200/70">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0E3975] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Impact Section */}
        <section className="bg-[#EAF2FC] rounded-[32px] p-8 sm:p-12 border border-[#0E3975]/15 text-center space-y-4">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-white px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Compassionate Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
            Serving People Through Love
          </h2>
          <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Every act of compassion reflects God&apos;s heart and restores dignity within communities.
          </p>
        </section>

        {/* Ending CTA */}
        <section className="bg-[#0E3975] text-white border border-[#0E3975] rounded-[32px] p-8 sm:p-14 text-center shadow-xl max-w-5xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="p-3 bg-white/10 border border-white/20 rounded-full w-fit mx-auto text-white">
            <Heart className="w-6 h-6 fill-white text-white" />
          </div>

          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block bg-white/10 px-4 py-1 rounded-full w-fit mx-auto border border-white/15">
            Compassionate Care
          </span>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Partner With Health &amp; Community Care
          </h2>

          <p className="text-[#EAF2FC]/90 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Your partnership supports nursing home care, family housing construction, and youth athletic ministries.
          </p>

          <div className="pt-4 flex justify-center">
            <a 
              href="#contact-form"
              onClick={() => {
                const el = document.getElementById('contact-form');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.hash = 'contact';
                }
              }} 
              className="inline-flex items-center gap-2 bg-[#EAF2FC] hover:bg-white text-[#0E3975] font-bold px-8 py-4 rounded-full text-sm shadow-xl transition-all hover:scale-[1.02] cursor-pointer group"
            >
              <Heart className="w-4 h-4 fill-[#0E3975] text-[#0E3975]" />
              <span>Partner With Body As God&apos;s Temple</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </section>

      </div>

    </div>
  );
}
