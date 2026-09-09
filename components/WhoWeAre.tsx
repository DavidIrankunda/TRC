'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { School, Users, Landmark, Flame } from 'lucide-react';

const VALUES = [
  {
    icon: Flame,
    title: 'Fellowship Ministry',
    desc: 'Spiritual discipleship, scripture study, prayer assemblies, and youth character movements.'
  },
  {
    icon: School,
    title: 'Education Ministry',
    desc: 'Tuition sponsorships, learning centers, literacy, and digital skill mentorship.'
  },
  {
    icon: Landmark,
    title: 'Economic Development Ministry',
    desc: 'Community savings circles, trade skill workshops, and seed micro-grants for families.'
  },
  {
    icon: Users,
    title: 'Body as God\'s Temple Ministry',
    desc: 'Community wellbeing through nutrition support, housing care, elder assistance, and sports.'
  }
];

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="py-24 bg-[#FAF9F6] overflow-hidden relative border-t border-b border-neutral-200/60 text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Presentation (Left Side) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square sm:aspect-[4/5] rounded-[32px] overflow-hidden shadow-sm border border-neutral-200 bg-[#0E3975]"
            >
              <Image
                src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740268/Goshen17.20.08_ppspib.jpg"
                alt="Community fellowship and growth"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-neutral-200 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#0E3975]" />
                  <span className="text-xs tracking-wider font-mono text-[#0E3975] uppercase font-bold">
                    Faith &amp; Action
                  </span>
                </div>
                <p className="text-[#0E3975] text-sm font-bold mt-1 font-display leading-tight">
                  Empowering lives through four core ministries of holistic restoration.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Text Content (Right Side) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold mb-3 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight mb-6">
              The Return Celebration (TRC)
            </h2>
            
            <p className="text-[#475569] font-light leading-relaxed mb-4">
              The Return Celebration (TRC) is an international Christian ministry dedicated to bringing holistic restoration to individuals, families, and communities. Driven by the belief that every return deserves a celebration, we serve through four main pillars: Fellowship, Education, Economic Development, and Community Health (&quot;Body as God&apos;s Temple&quot;).
            </p>

            <p className="text-[#475569] font-light leading-relaxed mb-8">
              Through spiritual discipleship, educational opportunities, self-reliant financial groups, and physical healthcare initiatives, TRC equips communities to thrive with dignity and purpose.
            </p>

            {/* Core Values grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl bg-white border border-neutral-200/80 hover:border-[#0E3975]/30 transition-all duration-350 shadow-sm"
                  >
                    <div className="p-2 h-10 w-10 rounded-lg bg-[#EAF2FC] text-[#0E3975] flex items-center justify-center flex-shrink-0 border border-[#0E3975]/15">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-display font-bold text-[#0E3975]">
                        {val.title}
                      </h3>
                      <p className="text-xs text-[#64748B] font-light mt-1 leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
