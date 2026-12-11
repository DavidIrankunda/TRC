'use client';

import { motion } from 'motion/react';
import { 
  BookOpen, Heart, Shield, Flame, HeartHandshake, Sprout, Compass, ShieldCheck,
  Landmark, ArrowRight, Target, Users, Droplets, Sun
} from 'lucide-react';
import { useDonateModal } from '@/components/DonateContext';

interface MinistryItem {
  name: string;
  short_name: string;
  link: string;
  icon: typeof BookOpen;
}

const MAIN_MINISTRIES: MinistryItem[] = [
  {
    name: 'Education Development Ministry',
    short_name: 'EDM',
    link: 'education',
    icon: BookOpen
  },
  {
    name: 'Spiritual Development Ministry',
    short_name: 'SDM',
    link: 'spiritual-growth',
    icon: Flame
  },
  {
    name: 'Economic Empowerment Ministry',
    short_name: 'EEM',
    link: 'economic-development',
    icon: Landmark
  },
  {
    name: 'Health & Physical Development Ministry',
    short_name: 'HPDM',
    link: 'citizen-first',
    icon: ShieldCheck
  }
];

interface FaithArticle {
  number: number;
  title: string;
  body: string;
  scriptures: string;
  icon: typeof BookOpen;
  fullWidth?: boolean;
  pillars?: {
    title: string;
    desc: string;
    icon: typeof BookOpen;
  }[];
  closing?: string;
}

const STATEMENT_OF_FAITH: FaithArticle[] = [
  {
    number: 1,
    title: 'The Holy Bible',
    body: 'We believe that the Holy Bible, consisting of the Old and New Testaments, is the inspired Word of God. We believe that God’s Word contains the truth necessary to guide humanity into His purposes and that all our teachings, decisions, and activities must remain rooted in Scripture.',
    scriptures: '2 Timothy 3:16–17; Psalm 119:105; John 17:17.',
    icon: BookOpen,
    fullWidth: true
  },
  {
    number: 2,
    title: 'God the Creator and the Trinity',
    body: 'We believe in one eternal, living, and sovereign God, who exists eternally in three Persons: God the Father, God the Son, and God the Holy Spirit. We believe that God is the Creator of heaven and earth and that all creation exists for His glory.',
    scriptures: 'Genesis 1:1; Matthew 28:19; 2 Corinthians 13:14.',
    icon: Shield
  },
  {
    number: 3,
    title: 'Humanity Created in the Image of God',
    body: 'We believe that God created humanity in His own image and likeness, male and female. We believe that human life is sacred and that every individual deserves love, respect, compassion, and an opportunity to fulfil God’s purpose.',
    scriptures: 'Genesis 1:26–27; Psalm 139:13–16.',
    icon: Users
  },
  {
    number: 4,
    title: 'Personal Relationship with God',
    body: 'We believe that God desires a personal relationship with humanity. Every believer is called to develop a life of prayer, worship, and study of the Bible in order to know and experience the love of God personally.',
    scriptures: 'John 14:6; James 4:8; 1 John 1:3.',
    icon: Heart
  },
  {
    number: 5,
    title: 'Fellowship, Love and Unity',
    body: 'We believe that God created humanity for relationship and fellowship. We believe that believers are called to love one another, live in peace, bear one another’s burdens, forgive, serve, and work together as one body in Christ. We reject division, hatred, selfishness, and discrimination, and uphold the biblical values of love, humility, reconciliation, and mutual responsibility.',
    scriptures: 'John 13:34–35; Acts 2:42–47; Ephesians 4:3–6.',
    icon: HeartHandshake
  },
  {
    number: 6,
    title: 'Water Baptism',
    body: 'We believe in water baptism by full immersion as a biblical act of obedience and public declaration of faith in Jesus Christ. Baptism symbolizes identification with Christ in His death, burial, and resurrection and the believer’s commitment to a new life in Him.',
    scriptures: 'Matthew 28:19; Acts 2:38; Romans 6:3–4.',
    icon: Droplets
  },
  {
    number: 7,
    title: 'Eternal Life and the Return of Christ',
    body: 'We believe in eternal life through Jesus Christ, the resurrection of the dead, the final judgment, and the eternal destiny of humanity. We believe that Jesus Christ will return as promised and that those who belong to Him will live eternally in the presence of God.',
    scriptures: 'John 3:16; John 11:25–26; 1 Thessalonians 4:16–17; Revelation 21:1–4.',
    icon: Sun
  },
  {
    number: 8,
    title: 'Holistic Human and Community Development',
    body: 'We believe that genuine transformation must address the whole person because humanity is created by God with physical, economic, spiritual, and educational needs and responsibilities. Inspired by God’s original design in Genesis 1–3, we are committed to promoting:',
    pillars: [
      {
        title: 'Physical Development',
        desc: 'Caring for health, nutrition, food security, clean water, sanitation, and the well-being of vulnerable people.',
        icon: ShieldCheck
      },
      {
        title: 'Economic Development',
        desc: 'Promoting responsible stewardship, financial literacy, savings, entrepreneurship, productive work, and economic empowerment.',
        icon: Landmark
      },
      {
        title: 'Spiritual Development',
        desc: 'Leading people into the knowledge of God through biblical teaching, prayer, worship, discipleship, and fellowship.',
        icon: Flame
      },
      {
        title: 'Educational Development',
        desc: 'Promoting knowledge, wisdom, quality education, character formation, and life skills.',
        icon: BookOpen
      }
    ],
    closing: 'We believe that these four areas are interconnected and must be pursued together to build healthy individuals and stronger communities.',
    scriptures: 'Genesis 1:28–30; Genesis 2:8–15; Proverbs 1:7; Matthew 22:37–39.',
    icon: Sprout,
    fullWidth: true
  }
];

interface AboutPageProps {
  onMinistryClick?: (page: string) => void;
}

export default function AboutPage({ onMinistryClick }: AboutPageProps = {}) {
  const { openDonateModal } = useDonateModal();
  const handleMinistryClick = (route: string) => {
    if (onMinistryClick) {
      onMinistryClick(route);
    } else {
      window.location.assign('#' + route);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-28 sm:pt-32 pb-20 text-[#1E293B] font-sans">
      
      {/* Intro Section: Who We Are */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200/60 scroll-mt-24" id="who-we-are">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            
            {/* Header / Intro */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold inline-block bg-[#EAF2FC] px-4 py-1.5 rounded-full border border-[#0E3975]/15">
                Welcome To TRC
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-[#0E3975] tracking-tight">
                Who We Are
              </h1>
              <p className="text-[#475569] text-base sm:text-xl font-light leading-relaxed max-w-2xl mx-auto">
                TRC is a community-based Christian organization operating in Rwanda, Africa.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={openDonateModal}
                  className="inline-flex items-center gap-2 bg-[#0E3975] hover:bg-[#082652] text-white text-sm font-semibold px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-white shrink-0" />
                  <span>Donate Now</span>
                </button>
                <a
                  href="#main-ministries"
                  className="inline-flex items-center gap-2 bg-[#EAF2FC] hover:bg-[#dce8f9] text-[#0E3975] border border-[#0E3975]/20 text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300"
                >
                  <span>Explore Ministries</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Vision & Mission Cards */}
            <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-[#EAF2FC] border border-[#0E3975]/20 rounded-3xl p-6 sm:p-7 text-left shadow-sm flex flex-col justify-between space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#0E3975] rounded-xl text-white shrink-0">
                    <Flame className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-display font-bold text-[#0E3975]">Vision</h2>
                </div>
                <p className="text-sm sm:text-base text-[#0E3975] font-semibold leading-relaxed">
                  Building communities that stand firmly on the truth of the Word of God.
                </p>
              </div>

              <div className="bg-[#FAF9F6] border border-[#0E3975]/20 rounded-3xl p-6 sm:p-7 text-left shadow-sm flex flex-col justify-between space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#EAF2FC] rounded-xl text-[#0E3975] shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-display font-bold text-[#0E3975]">Mission</h2>
                </div>
                <p className="text-sm sm:text-base text-[#475569] font-normal leading-relaxed">
                  To transform the whole person Spiritually, Educationally, Economically, and physically through Christ-centred community development.
                </p>
              </div>
            </div>

            {/* Whole-Person Transformation Explanation */}
            <div className="max-w-4xl mx-auto bg-[#FAF9F6] border border-[#0E3975]/15 rounded-3xl p-6 sm:p-8 text-left shadow-sm space-y-3">
              <div className="flex items-center gap-2.5 text-[#0E3975]">
                <div className="p-2 bg-[#EAF2FC] rounded-xl text-[#0E3975]">
                  <Target className="w-4 h-4 shrink-0" />
                </div>
                <h3 className="text-sm sm:text-base font-display font-bold uppercase tracking-wider text-[#0E3975]">
                  Our Approach
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#475569] font-light leading-relaxed">
                We believe that if we only address one problem, we may help a person temporarily.{' '}
                <span className="font-semibold text-[#0E3975]">
                  But if we address the whole person and the whole community, we can create lasting transformation.
                </span>{' '}
                That is why TRC works through our main Ministries.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Our Main Ministries Section */}
      <section className="py-20 bg-[#FAF9F6] border-b border-neutral-200/60 scroll-mt-24" id="main-ministries">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Our Main Ministries
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
              TRC works through four main Ministries to support whole-person and whole-community transformation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MAIN_MINISTRIES.map((ministry) => {
              const Icon = ministry.icon;
              return (
                <a
                  key={ministry.short_name}
                  href={`#${ministry.link}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMinistryClick(ministry.link);
                  }}
                  className="group bg-white hover:bg-[#EAF2FC]/40 border border-neutral-200/80 hover:border-[#0E3975]/30 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-2xl bg-[#EAF2FC] text-[#0E3975] group-hover:bg-[#0E3975] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0E3975] bg-[#EAF2FC] px-2.5 py-1 rounded-full border border-[#0E3975]/15">
                        {ministry.short_name}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-display font-bold text-[#0E3975] leading-snug">
                        {ministry.name}
                      </h3>
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-neutral-200/70 flex items-center justify-between text-xs font-semibold text-[#0E3975] group-hover:underline">
                    <span>Explore Ministry</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              );
            })}
          </div>

        </div>
      </section>

      {/* Biblical Foundation */}
      <section className="py-20 bg-[#FAF9F6] border-b border-neutral-200/60" id="biblical-foundation">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm space-y-6">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Luke 15:24
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Our Biblical Foundation
            </h2>
            <div className="p-4 sm:p-6 bg-[#EAF2FC]/60 border border-[#0E3975]/15 rounded-2xl max-w-2xl mx-auto">
              <p className="text-base sm:text-lg font-serif italic text-[#0E3975] font-bold">
                &ldquo;For this son of mine was dead and is alive again; he was lost and is found.&rsquo; So they began to celebrate.&rdquo;
              </p>
              <span className="text-xs font-mono font-bold text-[#0E3975] block mt-2 uppercase tracking-wider">— Luke 15:24</span>
            </div>
            <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed max-w-2xl mx-auto">
              Every ministry begins with the heart of the Father who celebrates every soul that returns home.
            </p>
          </div>
        </div>
      </section>

      {/* Statement of Faith */}
      <section className="py-24 bg-white scroll-mt-24" id="statement-of-faith">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold inline-block bg-[#EAF2FC] px-4 py-1.5 rounded-full border border-[#0E3975]/15">
              Biblical Convictions
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Statement of Faith
            </h2>
            <div className="bg-[#EAF2FC]/70 border border-[#0E3975]/15 rounded-2xl p-5 sm:p-6 text-left sm:text-center space-y-2.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0E3975]">
                Our Vision: Building communities that stand firmly on the truth of the Word of God.
              </p>
              <p className="text-xs sm:text-sm text-[#475569] font-light leading-relaxed font-sans">
                The Return Celebration (TRC) is founded upon the conviction that God&apos;s Word is the ultimate authority for faith, life, ministry, and community transformation. This Statement of Faith expresses the biblical truths we believe, teach, and uphold as an organization.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {STATEMENT_OF_FAITH.map((article, idx) => {
              const Icon = article.icon;
              return (
                <motion.article
                  key={article.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className={`bg-[#FAF9F6] border border-neutral-200/80 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md hover:border-[#0E3975]/30 transition-all duration-300 flex flex-col justify-between text-left space-y-5 ${
                    article.fullWidth ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-2xl w-fit bg-[#EAF2FC] text-[#0E3975] shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base sm:text-lg font-display font-bold text-[#0E3975] leading-snug">
                          {article.number}. {article.title}
                        </h3>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#0E3975] bg-white border border-[#0E3975]/15 px-2.5 py-1 rounded-full shrink-0">
                        0{article.number}
                      </span>
                    </div>

                    <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light font-sans">
                      {article.body}
                    </p>

                    {article.pillars && (
                      <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
                        {article.pillars.map((pillar) => {
                          const PillarIcon = pillar.icon;
                          return (
                            <div
                              key={pillar.title}
                              className="bg-white border border-neutral-200/80 rounded-2xl p-4 space-y-1.5"
                            >
                              <div className="flex items-center gap-2 text-[#0E3975]">
                                <PillarIcon className="w-4 h-4 shrink-0" />
                                <h4 className="text-xs sm:text-sm font-display font-bold text-[#0E3975]">
                                  {pillar.title}
                                </h4>
                              </div>
                              <p className="text-xs text-[#475569] font-light leading-relaxed font-sans">
                                {pillar.desc}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {article.closing && (
                      <p className="text-[#0E3975] text-xs sm:text-sm font-medium leading-relaxed font-sans pt-1">
                        {article.closing}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-neutral-200/70 flex items-start gap-2 text-[#0E3975]">
                    <BookOpen className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-80" />
                    <span className="text-xs font-mono font-semibold leading-relaxed">
                      {article.scriptures}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
