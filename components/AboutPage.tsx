'use client';

import { motion } from 'motion/react';
import { 
  BookOpen, Heart, Shield, Flame, HeartHandshake, Sprout, Compass, ShieldCheck,
  Landmark, ArrowRight, Target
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

const CORE_VALUES = [
  {
    title: 'Faith',
    desc: 'Rooted in biblical truth and unwavering trust in God’s promises for every individual. ',
    icon: Flame
  },
  {
    title: 'Love',
    desc: 'Reflecting the unconditional love, warmth, and grace of Jesus Christ to all people.',
    icon: Heart
  },
  {
    title: 'Integrity',
    desc: 'Walking in absolute honesty, transparency, and moral uprightness in every action.',
    icon: ShieldCheck
  },
  {
    title: 'Compassion',
    desc: 'Extending practical care, kindness, and support to the vulnerable and hurting.',
    icon: HeartHandshake
  },
  {
    title: 'Servant Leadership',
    desc: 'Leading by example with humility, dedication, and a heart committed to serving others. ',
    icon: Compass
  },
  {
    title: 'Biblical Truth',
    desc: 'Grounded firmly on the Holy Scriptures as our unshakeable divine guide and standard.',
    icon: BookOpen
  },
  {
    title: 'Stewardship',
    desc: 'Faithfully and transparently managing God’s resources with wisdom and accountability.',
    icon: Shield
  },
  {
    title: 'Transformation',
    desc: 'Cultivating holistic spiritual, personal, and community growth that glorifies God.',
    icon: Sprout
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

      {/* Core Values */}
      <section className="py-24 bg-white" id="core-values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Guiding Principles
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Our Core Values</h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light mt-2 leading-relaxed">
              Eight foundational values that shape our character, decisions, and community outreach.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="bg-[#FAF9F6] border border-neutral-200/80 p-6 rounded-3xl shadow-sm hover:shadow-md hover:border-[#0E3975]/30 transition-all duration-300 flex flex-col justify-between text-left"
                >
                  <div className="space-y-3">
                    <div className="p-3 rounded-2xl w-fit bg-[#EAF2FC] text-[#0E3975]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-display font-bold text-[#0E3975]">{value.title}</h3>
                      <p className="text-[#64748B] text-xs leading-relaxed font-light mt-1.5 font-sans">
                        {value.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
