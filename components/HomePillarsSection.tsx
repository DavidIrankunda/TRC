'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { HeartHandshake, BookOpen, Landmark, Shield } from 'lucide-react';

const MINISTRIES = [
  {
    title: 'Fellowship Ministry',
    id: 'spiritual-growth',
    icon: HeartHandshake,
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.45.25_xayesw.jpg',
    subtitle: 'Spiritual Restoration',
    desc: 'Restoring people into a living relationship with God through discipleship, prayer, worship, and Bible studies.'
  },
  {
    title: 'Education Ministry',
    id: 'education',
    icon: BookOpen,
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg',
    subtitle: 'Knowledge & Wisdom',
    desc: 'Preparing individuals through knowledge and biblical values, empowering the next generation with literacy, skills, and godly wisdom.'
  },
  {
    title: 'Economic Development Ministry',
    id: 'economic-development',
    icon: Landmark,
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.36.49_u3dgnq.jpg',
    subtitle: 'Financial Resilience',
    desc: 'Creating self-reliant and financially responsible families through business training, savings groups, and community empowerment.'
  },
  {
    title: 'Body as God\'s Temple Ministry',
    id: 'citizen-first',
    icon: Shield,
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.42.01_cchqsy.jpg',
    subtitle: 'Health & Compassion',
    desc: 'Promoting health, compassion and community wellbeing by honouring physical bodies and serving families in need with dignity.'
  }
];

interface HomePillarsSectionProps {
  onMinistryClick?: (page: string) => void;
}

export default function HomePillarsSection({ onMinistryClick }: HomePillarsSectionProps) {
  return (
    <section id="ministries" className="py-24 bg-[#0E3975] text-white relative overflow-hidden">
      {/* Visual background elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#EAF2FC]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro Head */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold"
          >
            Core Pillars
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight mt-3 mb-4"
          >
            Our Four Key Ministries
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#EAF2FC]/80 font-light text-sm sm:text-base leading-relaxed"
          >
            Every return deserves a celebration. We restore lives through four interconnected ministries built to serve individuals, families, and communities.
          </motion.p>
        </div>

        {/* Premium Glass Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MINISTRIES.map((dept, idx) => {
            const Icon = dept.icon;
            return (
              <motion.div
                key={dept.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onClick={() => onMinistryClick?.(dept.id)}
                className="bg-white/10 backdrop-blur-md rounded-[28px] overflow-hidden border border-white/20 hover:border-[#EAF2FC]/60 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between group h-full shadow-2xl cursor-pointer"
              >
                <div>
                  {/* Card Visual Header */}
                  <div className="relative aspect-video w-full bg-neutral-900 group-hover:scale-[1.02] transition-transform duration-300 overflow-hidden">
                    <Image
                      src={dept.image}
                      alt={dept.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover opacity-85 group-hover:opacity-100 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975] via-transparent to-black/20" />
                    
                    {/* Floating pill badge */}
                    <span className="absolute top-3 right-3 bg-[#0E3975]/90 backdrop-blur-md border border-white/20 rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#EAF2FC] font-semibold">
                      {dept.subtitle}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 text-left">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 bg-[#EAF2FC] text-[#0E3975] rounded-xl shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-white text-base leading-snug group-hover:text-[#EAF2FC] transition-colors">
                        {dept.title}
                      </h3>
                    </div>

                    <p className="text-[#EAF2FC]/90 text-xs sm:text-sm leading-relaxed font-light font-sans">
                      {dept.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#EAF2FC]/70 font-mono">
                  <span>Ministry 0{idx + 1}</span>
                  <span className="text-[#EAF2FC] group-hover:underline flex items-center gap-1">
                    <span>Explore Ministry</span>
                    <span>&rarr;</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
