'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, BookOpen, Heart, ChevronRight, Shield, 
  Network, Milestone, Flame, HeartHandshake, Sprout, Compass, ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';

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

const POSITIONS = [
  {
    title: 'President',
    role: 'Visionary & Spiritual Direction',
    desc: 'Provides executive spiritual vision, guards ministry doctrine, and directs global Kingdom mission initiatives.',
    icon: Compass
  },
  {
    title: 'Executive Director',
    role: 'Operational Leadership & Administration',
    desc: 'Oversees day-to-day administrative execution, inter-departmental harmony, and operational integrity.',
    icon: ShieldCheck
  },
  {
    title: 'Department Leaders',
    role: 'Pillar Strategy & Ministry Operations',
    desc: 'Leads our four core operational pillars: Fellowship, Education, Economic Development, and Health Care.',
    icon: Network
  },
  {
    title: 'Regional Coordinators',
    role: 'Community Hubs & Local Outreaches',
    desc: 'Coordinates local church partnerships, community assemblies, and regional ministry initiatives.',
    icon: Milestone
  },
  {
    title: 'Volunteers',
    role: 'Servant Hands & Outreach Ministry',
    desc: 'Dedicated believers serving across discipleship, student mentoring, savings circles, and community relief.',
    icon: Users
  }
];

const FAQ_ITEMS = [
  {
    question: "What is TRC?",
    answer: "A Christian ministry restoring lives through discipleship, education, health and economic transformation."
  },
  {
    question: "Who can join?",
    answer: "Everyone seeking spiritual growth and community transformation."
  },
  {
    question: "How can I partner?",
    answer: "Visit the Partner With Us page and complete the partnership form."
  },
  {
    question: "Where do you operate?",
    answer: "Through churches, schools and communities where God opens opportunities."
  }
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 text-[#1E293B] font-sans">
      
      {/* Hero Header */}
      <div className="bg-[#0E3975] text-white pt-32 pb-24 text-center relative overflow-hidden" id="about-hero">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block mb-3 bg-white/10 px-4 py-1 rounded-full w-fit mx-auto border border-white/15">
            The Return Celebration
          </span>
          <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight">
            About The Return Celebration
          </h1>
          <p className="text-base sm:text-xl font-light text-[#EAF2FC]/90 max-w-2xl mx-auto mt-4 leading-relaxed font-sans">
            Every Restored Life Is A Celebration
          </p>

          {/* Mission & Vision Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-4xl mx-auto text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:border-[#EAF2FC] transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-[#EAF2FC] rounded-xl text-[#0E3975]">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-display font-bold text-white">Our Mission</h3>
              </div>
              <p className="text-sm sm:text-base text-[#EAF2FC]/90 font-light leading-relaxed">
                Returning people to God&apos;s agenda.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-[#EAF2FC] border border-[#0E3975]/20 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 text-[#0E3975]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-[#0E3975] rounded-xl text-white">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-display font-bold text-[#0E3975]">Our Vision</h3>
              </div>
              <p className="text-sm sm:text-base text-[#0E3975]/90 font-bold leading-relaxed">
                Raising a generation that knows God and walks in His word.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Intro Section: Who We Are */}
      <section className="py-24 bg-white border-b border-neutral-200/60 scroll-mt-24" id="who-we-are">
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
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
                Who We Are
              </h2>
              
              <p className="text-[#475569] text-sm sm:text-base font-light leading-relaxed">
                The Return Celebration (TRC) exists to restore people to God&apos;s purpose through discipleship, education, economic empowerment and healthy living. Every transformed life becomes a testimony that glorifies God.
              </p>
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
      <section className="py-24 bg-white border-b border-neutral-200/60" id="core-values">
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

      {/* Organizational Structure (Positions Only) */}
      <section className="py-24 bg-[#FAF9F6] border-b border-neutral-200/60 scroll-mt-24" id="organization-structure">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold block mb-2 bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Governance &amp; Operations
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">
              Organizational Structure
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light mt-3 leading-relaxed">
              TRC operates with order, accountability, and clear leadership roles across all ministry spheres.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {POSITIONS.map((pos, idx) => {
              const Icon = pos.icon;
              return (
                <motion.div
                  key={pos.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-white border border-neutral-200/80 rounded-3xl p-6 sm:p-8 shadow-sm hover:border-[#0E3975]/30 transition-all duration-300 text-left flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-2xl w-fit">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-wider text-[#0E3975] uppercase font-bold block mb-1">
                        {pos.role}
                      </span>
                      <h3 className="text-lg font-display font-bold text-[#0E3975]">
                        {pos.title}
                      </h3>
                      <p className="text-[#64748B] text-xs font-light leading-relaxed mt-2 font-sans">
                        {pos.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white scroll-mt-24" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Questions &amp; Answers
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light mt-2 leading-relaxed">
              Common questions about The Return Celebration and our ministry operations.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-[#FAF9F6] rounded-2xl border border-neutral-200 overflow-hidden shadow-sm transition-all duration-300 text-left"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer"
                  >
                    <span className="font-display font-bold text-[#0E3975] text-sm sm:text-base pr-4">
                      {faq.question}
                    </span>
                    <span className={cn(
                      "p-1.5 rounded-full bg-[#EAF2FC] text-[#0E3975] transition-transform duration-300 flex items-center justify-center shrink-0",
                      isOpen && "rotate-180 bg-[#0E3975] text-white"
                    )}>
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </span>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-neutral-200 text-xs sm:text-sm text-[#475569] leading-relaxed font-light font-sans bg-white">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
