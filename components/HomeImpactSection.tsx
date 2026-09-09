'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { CheckCircle2, Star, Users, Home, School, Landmark } from 'lucide-react';

const CATEGORIES = [
  {
    title: 'Fellowship Ministry',
    desc: 'Guiding individuals into spiritual discipleship, scripture study, and prayer groups that establish firm biblical foundations.',
    statValue: '1,200+',
    statLabel: 'Discipled Members',
    icon: Landmark,
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.45.25_xayesw.jpg'
  },
  {
    title: 'Education Ministry',
    desc: 'Empowering children with tuition support, school books, literacy, digital competencies, and moral character mentorship.',
    statValue: '450+',
    statLabel: 'Students Supported',
    icon: School,
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen17.26.22_jqcs5c.jpg'
  },
  {
    title: 'Economic Development Ministry',
    desc: 'Fostering financial self-reliance through savings circles, seed capital micro-grants, and practical trade skill workshops.',
    statValue: '350+',
    statLabel: 'Families Empowered',
    icon: Users,
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740267/Goshen17.14.40_yjn0he.jpg'
  },
  {
    title: 'Body as God\'s Temple Ministry',
    desc: 'Promoting community wellbeing through child nutrition support, home housing care, eldercare visits, and family counseling.',
    statValue: '800+',
    statLabel: 'Families Reached',
    icon: Home,
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740271/Goshen23.41.16_ebaczx.jpg'
  }
];

export default function HomeImpactSection() {
  return (
    <section id="global-impact" className="py-24 bg-[#FAF9F6] relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-[#EAF2FC] border border-[#0E3975]/15 px-3 py-1 rounded-full text-[#0E3975] mb-3">
            <Star className="w-3.5 h-3.5 fill-current text-[#0E3975]" />
            <span className="text-[10px] font-mono tracking-wider font-bold uppercase">Holistic Ministry</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight">
            Our Ministry Impact
          </h2>
          
          <p className="text-xs sm:text-sm text-[#64748B] font-light mt-3 leading-relaxed">
            The Return Celebration brings comprehensive renewal across spiritual discipleship, education, economic empowerment, and community health.
          </p>
        </div>

        {/* 2x2 Clean Layout */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {CATEGORIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-[32px] p-8 border border-neutral-200/80 shadow-sm flex flex-col lg:flex-row gap-6 items-center hover:border-[#0E3975]/30 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Image panel */}
                <div className="w-full lg:w-44 h-44 relative rounded-2xl overflow-hidden shadow-sm flex-shrink-0 bg-[#0E3975]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 176px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Text Content */}
                <div className="flex-grow space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#EAF2FC] text-[#0E3975] rounded-xl">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-[#0E3975] text-lg leading-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="flex items-end gap-3 pt-2">
                    <div>
                      <span className="text-xl sm:text-2xl font-display font-bold text-[#0E3975] block leading-none">
                        {item.statValue}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider font-mono text-[#64748B] mt-1 block">
                        {item.statLabel}
                      </span>
                    </div>
                    <div className="ml-auto bg-[#EAF2FC] text-[#0E3975] border border-[#0E3975]/15 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> TRC Ministry
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
