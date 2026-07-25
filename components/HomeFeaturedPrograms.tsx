'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Quote, Calendar, CheckSquare, Heart } from 'lucide-react';

interface FellowshipItem {
  number: string;
  title: string;
  time: string;
  desc: string;
}

interface ProgramItem {
  tag: string;
  title: string;
  desc: string;
  story: string;
  author: string;
  image: string;
  accentText: string;
  isSchedule?: boolean;
  scheduleTitle?: string;
  fellowships?: FellowshipItem[];
}

const PROGRAMS: ProgramItem[] = [
  {
    tag: 'Spiritual Discipleship',
    title: 'TRC Fellowship & Discipleship',
    desc: 'Guiding individuals and families into spiritual renewal, regular scripture study, and prayer assemblies that build lasting faith and moral character.',
    isSchedule: true,
    scheduleTitle: 'Fellowship Structure',
    fellowships: [
      {
        number: '1',
        title: "Men's Discipleship Gathering",
        time: "Monthly Gathering",
        desc: "Men gather for prayer, Bible study, mentorship, and family strengthening as godly leaders."
      },
      {
        number: '2',
        title: "Women's Discipleship Gathering",
        time: "Monthly Gathering",
        desc: "Women gather for worship, discipleship, family support, and spiritual encouragement."
      },
      {
        number: '3',
        title: "Youth Discipleship Fellowship",
        time: "Monthly Gathering",
        desc: "Young adults and youth gather for worship, career guidance, character study, and purity teaching."
      },
      {
        number: '4',
        title: "TRC Worship Celebration",
        time: "Monthly Assembly",
        desc: "A united worship celebration bringing together all departments and community members."
      }
    ],
    story: '',
    author: 'TRC Fellowship Team',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.45.25_xayesw.jpg',
    accentText: '1,200+ Discipled'
  },
  {
    tag: 'Education Department',
    title: 'Knowledge & Values Program',
    desc: 'Empowering children and youth with literacy, digital competencies, school sponsorships, and character mentorship so no student drops out due to financial limitations.',
    story: '“TRC sponsorship allowed me to remain in school and focus on my studies with confidence and dignity.”',
    author: 'Sponsored Student',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg',
    accentText: '450+ Students Supported'
  },
  {
    tag: 'Economic Empowerment',
    title: 'TRC Economic Development',
    desc: 'Forming local savings circles, offering seed capital micro-grants, and providing vocational workshops that help families build self-reliant futures.',
    story: '“Through TRC savings circles and business training, our family started a small trade venture and now supports our children independently.”',
    author: 'Community Beneficiary',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740267/Goshen17.14.40_yjn0he.jpg',
    accentText: '350+ Families Empowered'
  },
  {
    tag: 'Community Care',
    title: 'Body as God\'s Temple',
    desc: 'Promoting community wellbeing through child nutrition distributions, housing repair support, eldercare visits, and marital stability seminars.',
    story: '“The care and counseling provided by TRC restored peace and stability to our home.”',
    author: 'Family Program Participant',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740271/Goshen23.41.16_ebaczx.jpg',
    accentText: '800+ Families Reached'
  }
];

export default function HomeFeaturedPrograms() {
  return (
    <section id="featured-programs" className="py-24 bg-[#FAF9F6] relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-1.5 bg-[#EAF2FC] border border-[#0E3975]/15 px-3 py-1 rounded-full text-[#0E3975] mb-3">
            <Heart className="w-3.5 h-3.5 fill-[#0E3975]" />
            <span className="text-[10px] font-mono tracking-widest font-bold uppercase">Department Highlights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight">
            Real Stories, Practical Transformation
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] font-light mt-3 leading-relaxed">
            Discover how The Return Celebration brings spiritual, educational, economic, and physical restoration to communities.
          </p>
        </div>

        {/* Alternating Blocks Stack */}
        <div className="space-y-24">
          {PROGRAMS.map((prog, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7 }}
                className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start"
              >
                {/* Photo Panel */}
                <div className={`lg:col-span-6 w-full ${isEven ? 'lg:order-1' : 'lg:order-2'} lg:sticky lg:top-24`}>
                  <div className="relative aspect-[4/3] rounded-[36px] overflow-hidden shadow-sm border border-neutral-200/80 group bg-[#0E3975]">
                    <Image
                      src={prog.image}
                      alt={prog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/60 via-transparent to-transparent" />
                    
                    <span className="absolute bottom-6 left-6 bg-[#0E3975]/90 backdrop-blur-md text-white text-[11px] font-bold font-mono border border-white/20 rounded-2xl px-4 py-2 flex items-center gap-2 shadow-lg">
                      <CheckSquare className="w-4 h-4 text-[#EAF2FC]" />
                      <span>{prog.accentText}</span>
                    </span>
                  </div>
                </div>

                {/* Content Panel */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="space-y-4">
                    <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
                      {prog.tag}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975]">
                      {prog.title}
                    </h3>
                    <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed">
                      {prog.desc}
                    </p>
                  </div>

                  {prog.isSchedule ? (
                    <div className="bg-white border border-neutral-200/80 p-6 sm:p-8 rounded-[32px] shadow-sm space-y-6 border-l-4 border-l-[#0E3975]">
                      <div className="flex items-center gap-2.5 pb-3 border-b border-neutral-100">
                        <div className="p-2 bg-[#EAF2FC] text-[#0E3975] rounded-xl">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-display font-bold text-[#0E3975] uppercase tracking-wider">
                            {prog.scheduleTitle}
                          </h4>
                          <p className="text-[10px] text-[#64748B] font-mono">TRC Fellowship Gatherings</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        {prog.fellowships?.map((item) => (
                          <div key={item.number} className="flex gap-4 text-left items-start">
                            <div className="w-7 h-7 rounded-full bg-[#EAF2FC] border border-[#0E3975]/15 flex items-center justify-center text-[#0E3975] text-xs font-bold font-mono shrink-0 mt-0.5">
                              {item.number}
                            </div>
                            <div className="space-y-1">
                              <h5 className="text-xs sm:text-sm font-bold text-[#0E3975]">
                                {item.title}
                              </h5>
                              <p className="inline-block px-2.5 py-0.5 rounded-full bg-[#EAF2FC] text-[10px] font-bold font-mono text-[#0E3975]">
                                {item.time}
                              </p>
                              <p className="text-[#64748B] font-light text-xs leading-relaxed">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white border border-neutral-200/80 p-6 sm:p-8 rounded-[32px] shadow-sm italic text-[#475569] text-xs sm:text-sm leading-relaxed border-l-4 border-l-[#0E3975]">
                      <p>&ldquo;{prog.story}&rdquo;</p>
                      <div className="mt-4 flex items-center gap-2 not-italic">
                        <div className="h-1.5 w-1.5 rounded-full bg-[#0E3975]" />
                        <span className="text-[11px] font-mono text-[#0E3975] font-bold">
                          — {prog.author}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
