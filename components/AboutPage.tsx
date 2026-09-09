'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  BookOpen, Heart, Shield, Flame, HeartHandshake, Sprout, Compass, ShieldCheck
} from 'lucide-react';

const CORE_VALUES = [
  {
    title: 'Faith',
    desc: 'Rooted in biblical truth and unwavering trust in God’s promises for every individual.',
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
    desc: 'Leading by example with humility, dedication, and a heart committed to serving others.',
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

export default function AboutPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-28 sm:pt-32 pb-20 text-[#1E293B] font-sans">
      
      {/* Intro Section: Who We Are */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200/60 scroll-mt-24" id="who-we-are">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Image */}
            <div className="lg:col-span-6 relative aspect-video sm:aspect-[4/3] rounded-[32px] overflow-hidden shadow-xl bg-[#0E3975]">
              <Image
                src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740268/Goshen17.20.08_ppspib.jpg"
                alt="The Return Celebration Ministry Gathering"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/70 via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
                Identity &amp; Purpose
              </span>
              <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#0E3975]">
                Who We Are
              </h1>
              
              <p className="text-[#475569] text-base sm:text-lg font-light leading-relaxed">
                The Return Celebration (TRC) exists to restore people to God&apos;s purpose through discipleship, education, economic empowerment and healthy living. Every transformed life becomes a testimony that glorifies God.
              </p>

              {/* Mission & Vision Cards */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FAF9F6] border border-[#0E3975]/20 rounded-2xl p-5 text-left">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="p-2 bg-[#EAF2FC] rounded-lg text-[#0E3975]">
                      <Compass className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-display font-bold text-[#0E3975]">Our Mission</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] font-normal leading-relaxed">
                    Returning people to God&apos;s agenda.
                  </p>
                </div>

                <div className="bg-[#EAF2FC] border border-[#0E3975]/20 rounded-2xl p-5 text-left">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="p-2 bg-[#0E3975] rounded-lg text-white">
                      <Flame className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-display font-bold text-[#0E3975]">Our Vision</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#0E3975] font-semibold leading-relaxed">
                    Raising a generation that knows God and walks in His word.
                  </p>
                </div>
              </div>
            </div>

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
