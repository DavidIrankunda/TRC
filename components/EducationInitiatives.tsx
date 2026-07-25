'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { School, MapPin, Award, BookOpen, GraduationCap, CheckCircle2, Star, Sparkles, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

const INITIATIVES = [
  {
    name: 'TRC Primary Learning Program',
    location: 'Community Learning Hubs',
    description: 'Providing foundational education, literacy, school materials, and tuition assistance for children in underserved communities.',
    highlights: ['Tuition & Learning Material Support', 'Character & Biblical Values Training', 'Interactive Digital Classrooms'],
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen17.26.22_jqcs5c.jpg'
  },
  {
    name: 'TRC Youth Mentorship & Leadership',
    location: 'Secondary & Community Centers',
    description: 'Preparing young scholars for higher academic pathways through leadership workshops, STEM exploration, and values-based character development.',
    highlights: ['Biblical Leadership Curriculum', 'Academic Mentorship', 'Youth Career Guidance'],
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg'
  }
];

const PROGRAMS = [
  {
    icon: GraduationCap,
    title: 'Zero Dropout Commitment',
    desc: 'Targeted support ensuring no student abandons education due to household financial hardship.'
  },
  {
    icon: BookOpen,
    title: 'Literacy & Values Curriculum',
    desc: 'Integrating academic excellence with strong moral principles and scriptural guidance.'
  },
  {
    icon: Award,
    title: 'TRC Scholarship Fund',
    desc: 'Awarding merit and need-based tuition sponsorships to promising students pursuing higher studies.'
  }
];

export default function EducationInitiatives() {
  const [activeInitiativeIndex, setActiveInitiativeIndex] = useState(0);

  return (
    <section id="education-initiatives" className="py-24 bg-[#0E3975] text-white overflow-hidden relative text-left">
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content and metrics bar */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[#EAF2FC] font-mono text-xs tracking-widest uppercase font-bold block bg-white/10 px-3 py-1 rounded-full w-fit border border-white/15">
              TRC Education Department
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
              Empowering Minds Through Knowledge & Faith
            </h2>
            <p className="text-[#EAF2FC]/90 font-light leading-relaxed max-w-2xl text-sm sm:text-base">
              Through educational sponsorship and mentorship, TRC equips children and youth with academic skills, moral grounding, and hope for a bright future.
            </p>
          </div>
          <div className="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col justify-center divide-y divide-white/10 shadow-xl">
            <div className="pb-4">
              <span className="text-3xl font-display font-bold text-white block">450+</span>
              <span className="text-xs uppercase font-mono tracking-widest text-[#EAF2FC]">Students Supported</span>
            </div>
            <div className="py-4">
              <span className="text-3xl font-display font-bold text-[#EAF2FC] block">100%</span>
              <span className="text-xs uppercase font-mono tracking-widest text-[#EAF2FC]">Commitment to Integrity</span>
            </div>
            <div className="pt-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-[#EAF2FC] fill-[#EAF2FC]" />
              <span className="text-xs text-white font-medium font-display">Luke 15:24</span>
            </div>
          </div>
        </div>

        {/* Initiatives Tab Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          
          {/* Navigation Options */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs tracking-widest font-mono text-[#EAF2FC] uppercase font-bold block">Select Focus</span>
              
              <div className="flex flex-col gap-3">
                {INITIATIVES.map((init, idx) => (
                  <button
                    key={init.name}
                    onClick={() => setActiveInitiativeIndex(idx)}
                    className={cn(
                      'text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer',
                      activeInitiativeIndex === idx
                        ? 'bg-white text-[#0E3975] border-white shadow-lg scale-[1.02]'
                        : 'bg-white/10 backdrop-blur-sm border-white/15 text-white hover:bg-white/20'
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <School className={cn('w-6 h-6', activeInitiativeIndex === idx ? 'text-[#0E3975]' : 'text-[#EAF2FC]')} />
                      <div>
                        <h3 className="font-display font-bold text-base leading-snug">{init.name}</h3>
                        <p className={cn('text-xs font-light tracking-wide mt-0.5 flex items-center gap-1.5', activeInitiativeIndex === idx ? 'text-[#0E3975]/80' : 'text-[#EAF2FC]/80')}>
                          <MapPin className="w-3.5 h-3.5 flex-shrink-0" /> {init.location}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected initiative details */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeInitiativeIndex}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <p className="text-[#EAF2FC]/90 text-sm sm:text-base font-light leading-relaxed">
                    {INITIATIVES[activeInitiativeIndex].description}
                  </p>
                  
                  <div className="space-y-3">
                    {INITIATIVES[activeInitiativeIndex].highlights.map((hlt) => (
                      <div key={hlt} className="flex items-center gap-2.5 text-xs text-white">
                        <CheckCircle2 className="w-4 h-4 text-[#EAF2FC] flex-shrink-0" />
                        <span>{hlt}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Visual Display */}
          <div className="lg:col-span-6">
            <div className="relative aspect-video sm:aspect-square bg-white/5 rounded-3xl overflow-hidden border border-white/15 shadow-2xl h-full min-h-[350px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeInitiativeIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={INITIATIVES[activeInitiativeIndex].image}
                    alt={INITIATIVES[activeInitiativeIndex].name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/80 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 border-t border-white/10 pt-16">
          {PROGRAMS.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 shadow-sm transition-all duration-300 flex flex-col items-start text-left"
              >
                <div className="p-3 bg-[#EAF2FC] rounded-xl text-[#0E3975] mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-display font-bold text-white mb-2">{prog.title}</h4>
                <p className="text-xs sm:text-sm text-[#EAF2FC]/80 font-light leading-relaxed">{prog.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
