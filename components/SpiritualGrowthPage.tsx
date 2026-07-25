'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Heart, Users, BookOpen, Compass, Sparkles, ArrowRight } from 'lucide-react';

const FELLOWSHIP_PROGRAMS = [
  {
    title: 'Connect Service',
    badge: 'Weekly Gathering',
    description: "Weekly worship gatherings including Men's Fellowship, Women's Fellowship, Youth Fellowship and Children's Fellowship.",
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.45.25_xayesw.jpg',
    icon: Users,
    highlights: ["Men's Fellowship", "Women's Fellowship", "Youth Fellowship", "Children's Fellowship"]
  },
  {
    title: 'Bible Study',
    badge: 'Discipleship & Scripture',
    description: 'Weekly discipleship program helping believers grow in Scripture and Christian living.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.48.23_yrkmnc.jpg',
    icon: BookOpen,
    highlights: ['Verse-by-Verse Study', 'Christian Living Principles', 'Prayer & Reflection', 'Small Group Discussion']
  },
  {
    title: 'Pastor For The People',
    badge: 'Leadership & Pastoral Ministry',
    description: "Leadership development initiative equipping pastors to faithfully preach God's Word and disciple believers.",
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/goshenPasterTraining_aveyry.jpg',
    icon: Compass,
    highlights: ['Biblical Exegesis', 'Servant Leadership', 'Pastoral Care Training', 'Community Shepherding']
  }
];

export default function SpiritualGrowthPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-20 text-left font-sans">
      
      {/* Hero Header */}
      <div className="relative h-[65vh] pt-24 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.45.25_xayesw.jpg"
          alt="Fellowship Department Worship Gathering"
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
            <span>Genesis 3:9</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white leading-tight"
          >
            Fellowship Department
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl font-light text-[#EAF2FC]/90 max-w-2xl mx-auto leading-relaxed"
          >
            Restoring People Into A Living Relationship With God
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Overview Section */}
        <section className="bg-white rounded-[32px] p-8 sm:p-14 border border-neutral-200/80 shadow-sm space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3.5 py-1 rounded-full w-fit border border-[#0E3975]/15">
                Department Mission &amp; Overview
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] leading-tight">
                Restoring Hearts &amp; Building Community
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-light font-sans">
                The Fellowship Department exists to restore people into a living relationship with God through worship, discipleship, biblical teaching and Christian community.
              </p>
              <div className="p-4 bg-[#EAF2FC]/60 border border-[#0E3975]/15 rounded-2xl flex items-center gap-3">
                <Compass className="w-5 h-5 text-[#0E3975] shrink-0" />
                <p className="text-xs sm:text-sm font-semibold text-[#0E3975] font-display">
                  &ldquo;And the Lord God called unto Adam, and said unto him, Where art thou?&rdquo; — Genesis 3:9
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-square sm:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-md border border-neutral-200 bg-[#0E3975]">
              <Image
                src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740268/Goshen23.43.33_fh4xc0.jpg"
                alt="Worship and Christian community"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/60 via-transparent to-transparent" />
            </div>
          </div>
        </section>

        {/* Alternating Program Cards Section */}
        <section className="space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Core Ministry Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Fellowship Initiatives
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
              Discover our primary gatherings and leadership movements designed for spiritual growth.
            </p>
          </div>

          <div className="space-y-16">
            {FELLOWSHIP_PROGRAMS.map((prog, idx) => {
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
                  {/* Large Image Side */}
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

        {/* Ending CTA Section */}
        <section className="bg-[#0E3975] text-white border border-[#0E3975] rounded-[32px] p-8 sm:p-14 text-center shadow-xl max-w-5xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="p-3 bg-white/10 border border-white/20 rounded-full w-fit mx-auto text-white">
            <Heart className="w-6 h-6 fill-white text-white" />
          </div>

          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block bg-white/10 px-4 py-1 rounded-full w-fit mx-auto border border-white/15">
            The Return Celebration
          </span>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Grow Together In Christ
          </h2>

          <p className="text-[#EAF2FC]/90 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Join our fellowship and become part of a community that follows God&apos;s purpose.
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
              <span>Partner With Fellowship</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </section>

      </div>

    </div>
  );
}
