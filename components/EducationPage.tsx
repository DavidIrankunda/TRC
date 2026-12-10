'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Utensils, Heart, ExternalLink } from 'lucide-react';
import { DONATE_URL } from '@/lib/constants';

interface BibleVerse {
  reference: string;
  text: string;
}

interface ProgramItem {
  title: string;
  badge: string;
  description: string;
  image: string;
  icon: typeof BookOpen;
  bible_verse?: BibleVerse;
  statistic?: string;
  highlights: string[];
}

const EDUCATION_PROGRAMS: ProgramItem[] = [
  {
    title: 'School Feeding Project',
    badge: 'Daily Nutrition',
    description: 'We provide meals (hot breakfast and lunch) every day. Currently, we are serving over 600 children between the ages of 3 and 12 from kindergarten, lower primary, and upper primary schools that provide Christian education. This helps the students learn in a good and supportive condition.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1780740270/Goshen23.34.35_wvrgrz.jpg',
    icon: Utensils,
    bible_verse: {
      reference: 'James 2:15–16',
      text: 'If a brother or sister is naked and destitute of daily food, and one of you says to them, ‘Depart in peace, be warmed and filled,’ but you do not give them the things which are needed for the body, what does it profit?'
    },
    statistic: 'Currently serving over 600 children between the ages of 3 and 12 every day.',
    highlights: ['Hot Breakfast & Lunch Daily', 'Over 600 Children Served', 'Ages 3–12 (KG & Primary)', 'Supportive Learning Condition']
  },
  {
    title: 'School For Christ Project',
    badge: 'Christian Education',
    description: 'We support the construction of Christian schools and the establishment of Christian school systems across Africa by providing biblical curricula and training. Every four months, we organize a Memory Verse Competition for the schools we partner with, with the goal of training children to know God and His Word while they are still young. In this project, we are currently partnering with 10 Christian schools.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1789762761/teacher_u6pxpi.jpg',
    icon: GraduationCap,
    bible_verse: {
      reference: 'Proverbs 22:6',
      text: 'Train up a child in the way he should go, and when he is old, he will not depart from it.'
    },
    statistic: 'Currently partnering with 10 Christian schools across Africa.',
    highlights: ['Christian School Construction Support', 'Biblical Curricula & Teacher Training', 'Quadrimonthly Memory Verse Competitions', '10 Partner Christian Schools']
  }
];

export default function EducationPage() {
  return (
    <div className="bg-[#F0EBE5] min-h-screen pb-20 space-y-16 text-left font-sans">
      
      {/* Visual Ministry Header Banner */}
      <div className="relative h-[50vh] min-h-[380px] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg"
          alt="Education Development Ministry - The Return Celebration"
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
            <span className="text-xs font-mono font-bold uppercase tracking-wider">EDM</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
            Education Development Ministry
          </h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/95 max-w-3xl mx-auto leading-relaxed font-sans">
            Education Development Ministry focuses on supporting children through practical educational assistance and Christian education, helping students learn in good and supportive conditions while growing in the knowledge of God and His Word.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Core Ministry Programs */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Core Ministry Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Education Development Initiatives
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
              Equipping children and schools with daily nutrition, biblical curricula, and supportive learning environments.
            </p>
          </div>

          <div className="space-y-12">
            {EDUCATION_PROGRAMS.map((prog, idx) => {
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

                    {/* Bible Verse */}
                    {prog.bible_verse && (
                      <div className="p-4 sm:p-5 bg-[#EAF2FC]/70 border border-[#0E3975]/15 rounded-2xl space-y-2 text-left">
                        <div className="flex items-center gap-2 text-[#0E3975]">
                          <BookOpen className="w-4 h-4 shrink-0" />
                          <span className="text-xs font-mono uppercase font-bold tracking-wider">
                            Scripture &mdash; {prog.bible_verse.reference}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base font-serif italic text-[#0E3975] font-semibold leading-relaxed">
                          &ldquo;{prog.bible_verse.text}&rdquo;
                        </p>
                      </div>
                    )}

                    {/* Statistic Callout */}
                    {prog.statistic && (
                      <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-[#FAF9F6] rounded-xl border border-[#0E3975]/15 text-[#0E3975] text-xs font-mono font-bold">
                        <span className="w-2 h-2 rounded-full bg-[#0E3975] shrink-0" />
                        <span>{prog.statistic}</span>
                      </div>
                    )}

                    {/* Highlights list */}
                    <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {prog.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs font-semibold text-[#0E3975] bg-[#FAF9F6] p-2.5 rounded-xl border border-neutral-200/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0E3975] shrink-0" />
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

        {/* Education Impact Section */}
        <section className="bg-[#EAF2FC] rounded-[32px] p-8 sm:p-12 border border-[#0E3975]/15 text-center space-y-4">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-white px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Generational Transformation
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
            Education Impact
          </h2>
          <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Through education, TRC helps create a generation equipped with knowledge, faith and responsibility.
          </p>
          <div className="pt-2">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0E3975] hover:bg-[#082652] text-white text-xs sm:text-sm font-bold px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
            >
              <Heart className="w-4 h-4 fill-white shrink-0" />
              <span>Donate to Support This Ministry</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
            </a>
          </div>
        </section>

      </div>

    </div>
  );
}
