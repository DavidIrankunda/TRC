'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

const CELLS = [
  {
    title: 'Worship & Prayer Assemblies',
    category: 'Fellowship Ministry',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.34.35_1_tbsdou.jpg',
    sizeClass: 'md:col-span-2 lg:col-span-4'
  },
  {
    title: 'Student Education & STEM',
    category: 'Education Ministry',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg',
    sizeClass: 'md:col-span-1 lg:col-span-4'
  },
  {
    title: 'Family Micro-Grants & Trade',
    category: 'Economic Development Ministry',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740267/Goshen17.14.40_yjn0he.jpg',
    sizeClass: 'md:col-span-1 lg:col-span-4'
  },
  {
    title: 'Community Housing Support',
    category: 'Body as God\'s Temple Ministry',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740271/Goshen23.41.16_ebaczx.jpg',
    sizeClass: 'md:col-span-1 lg:col-span-4'
  },
  {
    title: 'Leadership Mentorship',
    category: 'Fellowship Ministry',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1785353841/773d7f25-d1da-46a1-b6de-e7474551e5ff.png',
    sizeClass: 'md:col-span-1 lg:col-span-4'
  },
  {
    title: 'Youth Athletic Club',
    category: 'Body as God\'s Temple Ministry',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/v1782829995/fcgoshen_tcpzj5.jpg',
    sizeClass: 'md:col-span-2 lg:col-span-4'
  }
];

export default function HomeCommunitiesGrid() {
  return (
    <section id="communities-grid" className="py-24 bg-white relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title elements */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Ministry Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight mb-4">
            Communities We Are Building
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed font-sans">
            A visual overview of our four operational ministries working in harmony to restore lives.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-[250px]">
          {CELLS.map((cell, idx) => (
            <motion.div
              key={cell.title}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`relative overflow-hidden rounded-[32px] border border-neutral-200/80 shadow-sm cursor-pointer group hover:shadow-md transition-all duration-500 bg-[#0E3975] ${cell.sizeClass}`}
            >
              <Image
                src={cell.image}
                alt={cell.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                referrerPolicy="no-referrer"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/90 via-[#0E3975]/40 to-transparent" />

              <div className="absolute inset-x-8 bottom-8 flex items-end justify-between z-10 text-white">
                <div>
                  <span className="text-[10px] tracking-widest font-mono text-[#EAF2FC] uppercase font-bold block mb-1">
                    {cell.category}
                  </span>
                  <h3 className="text-lg font-display font-bold leading-tight text-white">
                    {cell.title}
                  </h3>
                </div>

                <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#EAF2FC] group-hover:text-[#0E3975] transition-all duration-350 flex-shrink-0">
                  <Plus className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
