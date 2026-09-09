'use client';

import { motion } from 'motion/react';
import { Heart, BookOpen, Users, Compass, ArrowRight } from 'lucide-react';

const STEPS = [
  {
    phase: 'Phase 01',
    title: 'Faith & Spiritual Renewal',
    label: 'Fellowship Ministry',
    desc: 'Spiritual foundation in Christ, regular scripture study, and prayer groups that build lasting moral conviction.',
    icon: Heart
  },
  {
    phase: 'Phase 02',
    title: 'Education & Literacy',
    label: 'Education Ministry',
    desc: 'Empowering children with tuition support, school supplies, computer skills, and character mentorship.',
    icon: BookOpen
  },
  {
    phase: 'Phase 03',
    title: 'Economic Empowerment',
    label: 'Economic Development Ministry',
    desc: 'Creating savings circles, micro-grants, and vocational trade skills so families achieve self-reliance.',
    icon: Compass
  },
  {
    phase: 'Phase 04',
    title: 'Health & Community Care',
    label: 'Body as God\'s Temple Ministry',
    desc: 'Promoting community health through nutrition support, housing care, elder assistance, and family counseling.',
    icon: Users
  }
];

export default function HomeJourneyHope() {
  return (
    <section id="journey-hope" className="py-24 bg-white relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Restoration Framework
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight mb-4">
            A Journey of Hope & Renewal
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
            The Return Celebration walks with individuals and families along a structured path to spiritual, educational, economic, and physical restoration.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-neutral-200/80 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#0E3975]/30 transition-all duration-300 relative group"
              >
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#64748B] font-bold block">
                    {step.phase}
                  </span>
                  <span className="text-xs font-serif italic text-[#0E3975] font-bold">
                    {step.label}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="p-3 rounded-2xl w-fit bg-[#EAF2FC] text-[#0E3975] border border-[#0E3975]/15">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#0E3975] flex items-center gap-2">
                    {step.title}
                  </h3>
                  <p className="text-[#475569] text-xs leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-100 flex items-center justify-between text-[10px] text-[#0E3975] font-mono font-bold">
                  <span>Pathway of Hope</span>
                  <span className="h-2 w-2 rounded-full bg-[#0E3975]" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
