'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { BookOpen, HeartHandshake, Home, ShieldCheck, Trophy, Heart, ExternalLink } from 'lucide-react';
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

const TEMPLE_PROGRAMS: ProgramItem[] = [
  {
    title: 'Nursing Home',
    badge: 'Elderly Care (70+ Years)',
    description: 'In Leviticus 19:32, God commands, “You shall rise before the gray headed and honor the presence of an old man, and fear your God: I am the Lord.” This program is dedicated to caring for elderly people who are 70 years old and above, especially those who do not have children, family members, or relatives to support them. In African society, many elderly people are abandoned and neglected because they are no longer physically strong enough to work or contribute economically. Sadly, some are even falsely accused of witchcraft simply because of advanced age. Because of this rejection, many suffer in isolation and die in deep sorrow, believing they are cursed. Through this program, we visit elderly people in their homes to clean their living environments, wash their clothes, cook food for them, and share meals with them. We also bring medical personnel to check their health, provide medications, and organize gatherings where they can eat together, play games, and share stories. Most importantly, we show them that they are loved, valued, and not forgotten by God.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.44.22_mwpt2c.jpg',
    icon: HeartHandshake,
    bible_verse: {
      reference: 'Leviticus 19:32',
      text: 'You shall rise before the gray headed and honor the presence of an old man, and fear your God: I am the Lord.'
    },
    statistic: 'Dedicated care for elderly people aged 70+ who lack family support.',
    highlights: ['Home visits, hygiene & meal preparation', 'Medical check-ups & necessary treatments', 'Recreational fellowship & community meals', 'Restoring dignity & demonstrating God’s love']
  },
  {
    title: 'Homes For Families',
    badge: 'Shelter & Family Restoration',
    description: 'In the Book of Job, Job says: “The stranger did not lodge in the street, But I opened my doors to the traveler” (Job 31:32). Through this program, we build decent houses for poor families who lack safe shelter. Many families live in fragile mud houses that collapse during heavy rains, destroying their belongings and leaving them homeless. Through this project, we build stable and safe homes for such families, restoring their dignity and protecting their children.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1781523214/support_rf0xwp.jpg',
    icon: Home,
    bible_verse: {
      reference: 'Job 31:32',
      text: 'The stranger did not lodge in the street, But I opened my doors to the traveler.'
    },
    highlights: ['Safe, durable home construction', 'Replacing unstable mud structures', 'Protecting vulnerable children and families', 'Restoring stability, safety, and human dignity']
  },
  {
    title: 'Sport for Christ',
    badge: 'Youth Athletics & Character',
    description: 'We believe that God gave young people energy and physical strength for a purpose, but that energy must be guided wisely. Therefore, we use football (soccer) as an outreach platform to build discipline, promote healthy living, encourage teamwork, and create opportunities to share biblical values and life skills with youth.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1782829995/fcgoshen_tcpzj5.jpg',
    icon: ShieldCheck,
    highlights: ['Football (soccer) outreach platform', 'Physical strength guided for godly purpose', 'Teamwork, discipline & healthy lifestyle', 'Biblical life skills & youth mentoring']
  },
  {
    title: 'Gospel Cup',
    badge: 'Community Sports & Outreach',
    description: 'The Gospel Cup is a community tournament that brings together youth from different villages and backgrounds through sports competitions. Alongside the games, the tournament provides opportunities for sharing the Gospel, promoting peace, teaching leadership, and addressing issues affecting young people such as violence and substance abuse.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1789762866/goshenSport_vplorq.jpg',
    icon: Trophy,
    highlights: ['Inter-village sports competitions', 'Sharing the Gospel & promoting peace', 'Youth leadership training', 'Preventing violence & substance abuse']
  }
];

export default function CitizenFirstPage() {
  return (
    <div className="bg-[#F0EBE5] min-h-screen pb-20 space-y-16 text-left font-sans">
      
      {/* Visual Ministry Header Banner */}
      <div className="relative h-[50vh] min-h-[380px] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.44.22_mwpt2c.jpg"
          alt="Health & Physical Development Ministry - The Return Celebration"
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
            <span className="text-xs font-mono font-bold uppercase tracking-wider">HPDM</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
            Health &amp; Physical Development Ministry
          </h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/95 max-w-3xl mx-auto leading-relaxed font-sans">
            Health &amp; Physical Development Ministry focuses on caring for the human body as the temple of the Holy Spirit through community health outreach, medical camps, sports, and compassionate care for the elderly and vulnerable.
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
              Health &amp; Physical Development Initiatives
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

        {/* Health Impact */}
        <section className="bg-[#EAF2FC] rounded-[32px] p-8 sm:p-12 border border-[#0E3975]/15 text-center space-y-4">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-white px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Compassionate Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
            Health &amp; Physical Development Impact
          </h2>
          <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Through compassionate care, decent shelter, and youth sports, TRC helps people protect their health, restore their dignity, and honor God with their bodies.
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
