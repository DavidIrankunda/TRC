'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { BookOpen, HeartHandshake, Landmark, ShieldCheck, Heart, ExternalLink } from 'lucide-react';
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

const ECONOMIC_PROGRAMS: ProgramItem[] = [
  {
    title: 'Goshen Christian Fund',
    badge: 'Start-Up Capital & Enterprise',
    description: 'These funds aim to support men and women by providing access to start-up capital so that they can begin businesses, become financially productive, and grow economically. We believe that no one was created to suffer from a lack of basic needs in life. From the beginning, as recorded in the Book of Genesis, God provided what humanity needed and entrusted people with the responsibility to cultivate, work, and care for what He had provided. Likewise, throughout the Book of Proverbs, God teaches that people should use their hands, work diligently, and become productive, trusting Him for the blessing that follows faithful labour. However, because the world has been affected by sin and corrupted systems, many barriers hinder people from becoming economically productive. Political, religious, and social systems can sometimes create circumstances in which some people find themselves trapped in extreme poverty. At the same time, we also recognize that some people remain unproductive because of laziness or because they have developed a dependence on receiving everything freely without being willing to work for it. Therefore, this fund seeks to help people overcome such barriers by giving them an opportunity to work, create, build, and become financially independent through honest labour and responsible use of the opportunities God provides.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1780740267/Goshen17.14.40_yjn0he.jpg',
    icon: Landmark,
    bible_verse: {
      reference: 'Proverbs 12:11',
      text: 'He who tills his land will be satisfied with bread, but he who follows frivolity is devoid of wisdom.'
    },
    highlights: ['Access to business start-up capital', 'Financial productivity & economic growth', 'Dignity of honest labour & stewardship', 'Overcoming barriers to self-reliance']
  },
  {
    title: 'Hope For Women',
    badge: 'Widows & Single Mothers',
    description: 'The Bible shows how Jesus paid special attention to widows and single mothers, and we carry that same heart of compassion. In this century, we have witnessed many wars that have taken the lives of men, as well as intense family conflicts that have resulted in many divorces, placing children in vulnerable situations. Therefore, this program is specifically designed for women who find themselves in such circumstances. It seeks to support them by providing vocational skills, supporting their children in their education, and helping them establish small businesses so that they can become more self-reliant and provide a better future for their families.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1789762761/wommen_n1webm.jpg',
    icon: HeartHandshake,
    bible_verse: {
      reference: 'Psalm 68:5',
      text: 'A father of the fatherless, a defender of widows, Is God in His holy habitation.'
    },
    highlights: ['Vocational skills development', 'Children education support', 'Small business establishment', 'Restoring dignity & self-reliance']
  },
  {
    title: 'Community Saving Groups',
    badge: 'Community Savings',
    description: 'In the Book of Genesis, we see Joseph, who saved the lives of many people during a critical moment because he had already understood the principle of saving. In the same context, we create saving groups in different communities, teaching them the system of saving from small amounts to achieve bigger goals. We also help them learn how to save for difficult seasons, because everyone on earth passes through different seasons, whether good or bad.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1782833572/savingGroup_deoi8z.jpg',
    icon: ShieldCheck,
    bible_verse: {
      reference: 'Genesis 41:35',
      text: 'And let them gather all the food of those good years that are coming, and store up grain under the authority of Pharaoh, and let them keep food in the cities.'
    },
    highlights: ['Community-based saving systems', 'Saving from small amounts for big goals', 'Emergency preparedness for difficult seasons', 'Biblical wisdom & mutual accountability']
  }
];

export default function EconomicDevelopmentPage() {
  return (
    <div className="bg-[#F0EBE5] min-h-screen pb-20 space-y-16 text-left font-sans">
      
      {/* Visual Ministry Header Banner */}
      <div className="relative h-[50vh] min-h-[380px] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/v1782833408/businessclass_nfc4l3.jpg"
          alt="Economic Empowerment Ministry - The Return Celebration"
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
            <span className="text-xs font-mono font-bold uppercase tracking-wider">EEM</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
            Economic Empowerment Ministry
          </h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/95 max-w-3xl mx-auto leading-relaxed font-sans">
            Economic Empowerment Ministry seeks to help people become financially productive, self-reliant, and responsible through opportunities for work, entrepreneurship, financial literacy, vocational skills, and community saving.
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
              Economic Empowerment Initiatives
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
              Equipping families and communities with capital, vocational skills, and sustainable saving habits.
            </p>
          </div>

          <div className="space-y-12">
            {ECONOMIC_PROGRAMS.map((prog, idx) => {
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

        {/* Impact Section */}
        <section className="bg-[#EAF2FC] rounded-[32px] p-8 sm:p-12 border border-[#0E3975]/15 text-center space-y-4">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-white px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Sustainable Communities
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
            Economic Empowerment Impact
          </h2>
          <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Through economic empowerment, TRC helps families and communities move from poverty and dependency toward productivity, self-reliance, and responsibility.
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
