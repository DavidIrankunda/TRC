'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { BookOpen, Flame, HeartHandshake, ShieldCheck, Users, Heart, ExternalLink } from 'lucide-react';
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
  bible_references?: BibleVerse[];
  statistic?: string;
  highlights: string[];
}

const SPIRITUAL_PROGRAMS: ProgramItem[] = [
  {
    title: 'Bible Study',
    badge: 'Discipleship & Scripture',
    description: 'Every Saturday morning, approximately 320 registered members gather for Bible study in 22 groups (small churches). We believe that God has given everyone the opportunity and privilege to open and read His Word personally; no one is supposed to depend on another person to read the Bible for them. We also believe that no one is wiser than another when it comes to understanding and explaining the Scriptures. Rather, we all depend on the Holy Spirit, who helps us understand the Word of God. We believe that when anyone gives his or her life to Jesus Christ, it is a commitment and a promise, and that the Holy Spirit is given to us as our Helper.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.48.23_yrkmnc.jpg',
    icon: BookOpen,
    bible_verse: {
      reference: 'John 14:26',
      text: 'But the Helper, the Holy Spirit, whom the Father will send in My name, He will teach you all things.'
    },
    statistic: 'Approximately 320 registered members in 22 groups (small churches) every Saturday morning.',
    highlights: ['Approximately 320 registered members', '22 groups (small churches)', 'Personal Scripture engagement', 'Holy Spirit as our Helper']
  },
  {
    title: 'Discipleship School',
    badge: 'Ministry Equipping',
    description: 'The Bible says, “As iron sharpens iron, So a man sharpens the countenance of his friend” (Proverbs 27:17). In the same way, Jesus gave us the command to “Go therefore and make disciples of all the nations” (Matthew 28:19). It is within this biblical context that, during the six-month program, we invite well-trusted and spiritually mature men who are grounded in the Word of God to journey alongside the new staff, workers, and volunteers of TRC Ministry, sharing their testimonies, wisdom, and experiences to encourage, strengthen, and equip them for the work of ministry.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1785353841/773d7f25-d1da-46a1-b6de-e7474551e5ff.png',
    icon: ShieldCheck,
    bible_references: [
      {
        reference: 'Proverbs 27:17',
        text: 'As iron sharpens iron, So a man sharpens the countenance of his friend.'
      },
      {
        reference: 'Matthew 28:19',
        text: 'Go therefore and make disciples of all the nations.'
      }
    ],
    highlights: ['Six-month intensive equipping program', 'Mentorship by spiritually mature leaders', 'Equipping new staff, workers & volunteers', 'Rooted in biblical discipleship']
  },
  {
    title: 'Pastors for The People',
    badge: 'Shepherd Leadership',
    description: 'The vision of this program is grounded in Ezekiel 34, where God warns the shepherds—Pastors, Bishops, Evangelists, and other Christian leaders—that they must faithfully care for His sheep (believers), rather than using them to fulfil their own desires. Therefore, on a quarterly basis, we organize training to equip pastors and leaders of Christian institutions with the knowledge, character, and practical skills needed to faithfully serve Christians and believers in the different communities where God has called them to minister.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1781172297/GoshenMission17.48.58_cos5wm.jpg',
    icon: Flame,
    bible_verse: {
      reference: 'Ezekiel 34:2',
      text: 'Son of man, prophesy against the shepherds of Israel, prophesy and say to them, ‘Thus says the Lord GOD to the shepherds: “Woe to the shepherds of Israel who feed themselves! Should not the shepherds feed the flocks?”'
    },
    highlights: ['Quarterly pastoral equipping conferences', 'Servant leadership & character formation', 'Equipping institutional leaders', 'Faithful community shepherding']
  },
  {
    title: 'Youth Outreach',
    badge: 'Youth & High Schools',
    description: 'We believe that youth is a gift from God for a certain season; it is not a permanent gift—it comes and goes. During their teenage years, the devil may deceive young people into believing that they must simply enjoy the pleasures of the world. But the truth is that the choices they make today can create consequences that may cause them to suffer and experience emotional and mental struggles later in life. Our desire is to raise a generation that will not live with regret because of the choices they made during their youth. Therefore, through football matches and open-air evangelism in government high schools, we reach teenagers with biblical teaching on purity, avoiding alcohol, sexual immorality, smoking, and other harmful behaviours, while encouraging them to use their time wisely and honour God during their youth. Today, through these efforts, we are reaching more than 9,000 young people every month, teaching and encouraging them to make godly choices that will protect their future and help them live lives that honour God.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1780740270/Goshen23.34.35_1_tbsdou.jpg',
    icon: Users,
    bible_verse: {
      reference: 'Ecclesiastes 12:1',
      text: 'Remember now your Creator in the days of your youth, Before the difficult days come...'
    },
    statistic: 'More than 9,000 young people reached every month.',
    highlights: ['More than 9,000 young people reached every month', 'Open-air high school evangelism', 'Purity, character & avoiding harmful lifestyles', 'Football matches & youth engagements']
  },
  {
    title: 'Connect Service',
    badge: 'Monthly Unified Worship',
    description: 'As believers and followers of Jesus Christ, we believe that when people meet as the Body of Christ for fellowship and worship, it is according to the purpose of the Lord. Therefore, every 3rd Sunday of the month, all beneficiaries of the TRC Ministry family—including staff, workers, volunteers, small church members, Men’s Ministry members, Women’s Ministry members, Youth Ministry members, and Children’s Ministry members—come together for the Monthly Connect Service. This gathering is a time for Holy Communion, testimonies, celebrating what the Lord has done, fellowship, and sharing the Word of God, as we strengthen one another in faith and remain united as the Body of Christ.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.45.25_xayesw.jpg',
    icon: HeartHandshake,
    bible_verse: {
      reference: 'Hebrews 10:24–25',
      text: 'And let us consider one another to stir up love and good works, not forsaking the assembling of ourselves together…'
    },
    statistic: 'Every 3rd Sunday of the month uniting all TRC ministries and beneficiaries.',
    highlights: ['Monthly Holy Communion & worship', 'Men, Women, Youth & Children united', 'Testimonies & celebrating God’s works', 'Strengthening unity as the Body of Christ']
  }
];

export default function SpiritualGrowthPage() {
  return (
    <div className="bg-[#F0EBE5] min-h-screen pb-20 space-y-16 text-left font-sans">
      
      {/* Visual Ministry Header Banner */}
      <div className="relative h-[50vh] min-h-[380px] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740268/Goshen23.43.33_fh4xc0.jpg"
          alt="Spiritual Development Ministry - The Return Celebration"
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
            <span className="text-xs font-mono font-bold uppercase tracking-wider">SDM</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
            Spiritual Development Ministry
          </h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/95 max-w-3xl mx-auto leading-relaxed font-sans">
            Spiritual Development Ministry exists to help people grow in the knowledge of God&apos;s Word, develop spiritually mature lives, strengthen Christian leaders, reach young people with biblical teaching, and build a united community of believers.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Core Ministry Programs Section */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Core Ministry Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Spiritual Development Initiatives
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
              Growing in God&apos;s Word, equipping servant leaders, and reaching the next generation with biblical truth.
            </p>
          </div>

          <div className="space-y-12">
            {SPIRITUAL_PROGRAMS.map((prog, idx) => {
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

                    {/* Single Bible Verse */}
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

                    {/* Multiple Bible References */}
                    {prog.bible_references && (
                      <div className="p-4 sm:p-5 bg-[#EAF2FC]/70 border border-[#0E3975]/15 rounded-2xl space-y-3 text-left">
                        {prog.bible_references.map((verse) => (
                          <div key={verse.reference} className="space-y-1">
                            <div className="flex items-center gap-2 text-[#0E3975]">
                              <BookOpen className="w-4 h-4 shrink-0" />
                              <span className="text-xs font-mono uppercase font-bold tracking-wider">
                                Scripture &mdash; {verse.reference}
                              </span>
                            </div>
                            <p className="text-sm sm:text-base font-serif italic text-[#0E3975] font-semibold leading-relaxed">
                              &ldquo;{verse.text}&rdquo;
                            </p>
                          </div>
                        ))}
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

        {/* Spiritual Impact Section */}
        <section className="bg-[#EAF2FC] rounded-[32px] p-8 sm:p-12 border border-[#0E3975]/15 text-center space-y-4">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-white px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Spiritual Transformation
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
            Spiritual Development Impact
          </h2>
          <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Through spiritual development, TRC helps people grow in God&apos;s Word, strengthen leaders, and build a united community of believers.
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
