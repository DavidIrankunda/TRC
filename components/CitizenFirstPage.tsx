'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { BookOpen, HeartHandshake, Home, ShieldCheck, Sparkles } from 'lucide-react';

const TEMPLE_PROGRAMS = [
  {
    title: 'Nursing Home',
    badge: 'Elderly Care (70+ Years)',
    description: 'Providing compassionate care, dignity, companionship, and practical support for elderly people aged 70 years and above.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.44.22_mwpt2c.jpg',
    icon: HeartHandshake,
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
    badge: 'Youth & Character Ministry',
    description: 'A sports and discipline ministry developing physical fitness, teamwork, leadership and Christian character among young people.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1782829995/fcgoshen_tcpzj5.jpg',
    icon: ShieldCheck,
    highlights: ['Physical Fitness', 'Youth Discipline', 'Teamwork & Leadership', 'Christian Character']
  },
  {
    title: 'Gospel Cup',
    badge: 'Community Tournament',
    description: 'A community sports tournament promoting healthy living, unity, peacebuilding, youth engagement and sharing the Gospel.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.42.01_cchqsy.jpg',
    icon: Sparkles,
    highlights: ['Healthy Living', 'Community Unity', 'Peacebuilding', 'Evangelism & Outreach']
  }
];

export default function CitizenFirstPage() {
  return (
    <div className="bg-[#F0EBE5] min-h-screen pb-20 space-y-16 text-left font-sans">
      
      {/* Visual Ministry Header Banner */}
      <div className="relative h-[50vh] min-h-[380px] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.44.22_mwpt2c.jpg"
          alt="Body as God's Temple Ministry - The Return Celebration"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F0EBE5] via-[#0E3975]/80 to-[#0E3975]/50 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-[#EAF2FC] border border-[#0E3975]/20 px-4 py-1.5 rounded-full text-[#0E3975] mb-1 mx-auto"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#0E3975]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider">Biblical Ministry</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
            Body as God&apos;s Temple Ministry
          </h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/95 max-w-2xl mx-auto leading-relaxed font-sans">
            Promoting healthy living, compassionate care, and community wellbeing by encouraging people to honour God through caring for their bodies and serving others.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Biblical Foundation Scripture Callout */}
        <section className="max-w-4xl mx-auto bg-white rounded-[24px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-2xl shrink-0 mt-0.5">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 text-left">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase font-bold tracking-wider text-[#0E3975] bg-[#EAF2FC] px-2.5 py-0.5 rounded-full">
                  Biblical Foundation &mdash; Genesis 1:29
                </span>
              </div>
              <p className="text-base sm:text-lg font-serif italic text-[#0E3975] font-semibold leading-relaxed">
                &ldquo;Then God said, &lsquo;I give you every seed-bearing plant on the face of the whole earth and every tree that has fruit with seed in it. They will be yours for food.&rsquo;&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* Core Ministry Programs */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Core Ministry Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Body as God&apos;s Temple Initiatives
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
              Serving the elderly, sheltering vulnerable families, and nurturing youth health through sports and fellowship.
            </p>
          </div>

          <div className="space-y-12">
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
                  {/* Image Side */}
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

                  {/* Content Side */}
                  <div className={`lg:col-span-6 space-y-6 ${!isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-[#EAF2FC] text-[#0E3975] rounded-xl">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#0E3975]">
                        {prog.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975]">
                      {prog.title}
                    </h3>

                    <p className="text-[#475569] text-sm sm:text-base font-light leading-relaxed font-sans">
                      {prog.description}
                    </p>

                    {/* Highlights list */}
                    <div className="pt-2 grid grid-cols-2 gap-2.5">
                      {prog.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs font-semibold text-[#0E3975] bg-[#FAF9F6] p-2.5 rounded-xl border border-neutral-200/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0E3975]" />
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

        {/* Compassionate Care Impact */}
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

      </div>

    </div>
  );
}
