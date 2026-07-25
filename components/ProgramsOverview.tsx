'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, BookOpen, Coins, Heart, CheckCircle, Play, Sparkles, Flame
} from 'lucide-react';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  {
    id: 'fellowship',
    title: 'Fellowship Department',
    subtitle: 'Spiritual Restoration & Discipleship',
    icon: Flame,
    programs: [
      {
        name: 'Weekly Discipleship Groups',
        bullet: 'Spiritual Grounding',
        desc: 'Small group gatherings focused on prayer, Bible study, and building strong spiritual foundations.'
      },
      {
        name: 'Youth & Family Fellowship',
        bullet: 'Character Mentorship',
        desc: 'Inspiring youth and young adults to walk in godly purpose, purity, and leadership.'
      },
      {
        name: 'Worship & Prayer Assemblies',
        bullet: 'Spiritual Renewal',
        desc: 'Gatherings celebrating God\'s love, worshiping together, and seeking spiritual transformation.'
      }
    ]
  },
  {
    id: 'education',
    title: 'Education Department',
    subtitle: 'Knowledge, Literacy & Biblical Values',
    icon: BookOpen,
    programs: [
      {
        name: 'Student Tuition Sponsorship',
        bullet: 'Zero Dropout Goal',
        desc: 'Covering complete tuition, learning supplies, and uniforms for children from vulnerable families.'
      },
      {
        name: 'Digital & STEM Skills',
        bullet: 'Next-Gen Mentorship',
        desc: 'Equipping youth with computer literacy, logic, problem-solving, and practical digital competencies.'
      },
      {
        name: 'Character & Values Training',
        bullet: 'Moral Leadership',
        desc: 'Integrating academic studies with strong ethical foundations and biblical character mentoring.'
      }
    ]
  },
  {
    id: 'economic',
    title: 'Economic Development',
    subtitle: 'Financial Literacy & Self-Reliance',
    icon: Coins,
    programs: [
      {
        name: 'Community Savings Circles',
        bullet: 'Self-Reliant Cooperatives',
        desc: 'Empowering households to save together, manage funds transparently, and access emergency credit.'
      },
      {
        name: 'Micro-Grants & Seed Capital',
        bullet: 'Business Incubation',
        desc: 'Providing seed support and business coaching to aspiring family entrepreneurs and local traders.'
      },
      {
        name: 'Vocational Training',
        bullet: 'Practical Skill Building',
        desc: 'Hands-on workshops teaching bookkeeping, tailoring, crafts, and commercial agriculture skills.'
      }
    ]
  },
  {
    id: 'health',
    title: 'Body as God\'s Temple',
    subtitle: 'Health, Compassion & Wellbeing',
    icon: Heart,
    programs: [
      {
        name: 'Child Health & Nutrition',
        bullet: 'Malnutrition Prevention',
        desc: 'Providing regular milk distributions, health checkups, and nutritional support for young children.'
      },
      {
        name: 'Elderly Care & Compassion',
        bullet: 'Community Relief',
        desc: 'Providing food supplies, hygiene support, and companionship for isolated elderly individuals.'
      },
      {
        name: 'Family Counseling & Housing Care',
        bullet: 'Domestic Wellbeing',
        desc: 'Family counseling and practical home repairs for vulnerable households in severe shelter need.'
      }
    ]
  }
];

export default function ProgramsOverview({ activeTabOverride, onTabChange }: { activeTabOverride?: string, onTabChange?: (tab: string) => void }) {
  const [activeCategory, setActiveCategory] = useState('fellowship');
  
  const currentCategory = activeTabOverride || activeCategory;
  const setCategory = onTabChange || setActiveCategory;

  const activeData = CATEGORIES.find(c => c.id === currentCategory) || CATEGORIES[0];

  return (
    <section id="programs-overview" className="py-24 bg-[#FAF9F6] border-b border-neutral-200/60 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            TRC Departments
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight mb-4">
            Four Pillars of Ministry
          </h2>
          <p className="text-[#64748B] font-light text-sm sm:text-base leading-relaxed">
            The Return Celebration operates through four key departments designed to bring spiritual, educational, economic, and physical restoration.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 bg-white p-2.5 rounded-3xl max-w-4xl mx-auto border border-neutral-200 shadow-sm">
          {CATEGORIES.map((cat) => {
            const IconComponent = cat.icon;
            const isActive = cat.id === currentCategory;
            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={cn(
                  'flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer flex-1 min-w-[140px] justify-center md:flex-initial font-display',
                  isActive
                    ? 'bg-[#0E3975] text-white shadow-md'
                    : 'text-[#475569] hover:bg-[#EAF2FC] hover:text-[#0E3975]'
                )}
              >
                <IconComponent className={cn('w-4 h-4', isActive ? 'text-white' : 'text-[#0E3975]')} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Descriptive banner */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <motion.div
            key={currentCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-xl font-display font-bold text-[#0E3975]">
              {activeData.title}
            </h3>
            <p className="text-[#0E3975] text-xs font-mono tracking-widest uppercase mt-1 font-semibold">
              {activeData.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Motion Grid of Program Cards */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {activeData.programs.map((prog, idx) => (
              <motion.div
                key={prog.name}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-white rounded-[32px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm hover:shadow-md hover:border-[#0E3975]/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-mono text-[#0E3975] font-bold uppercase tracking-wider bg-[#EAF2FC] px-2.5 py-1 rounded-full">
                      {prog.bullet}
                    </span>
                    <span className="h-6 w-6 rounded-full bg-[#EAF2FC] flex items-center justify-center text-[10px] text-[#0E3975] font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  <h4 className="text-lg font-display font-bold text-[#0E3975] mb-3 group-hover:text-[#082652] transition-colors">
                    {prog.name}
                  </h4>

                  <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed">
                    {prog.desc}
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-[#0E3975] flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#0E3975]" /> TRC Initiative
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
