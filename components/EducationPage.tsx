'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  GraduationCap, BookOpen, MapPin, Award, 
  CheckCircle, Landmark, Heart, Quote
} from 'lucide-react';

const EDUCATION_PROGRAMS = [
  {
    name: 'TRC Primary Education Initiative',
    sub: 'Foundational Knowledge & Values',
    desc: 'Bringing quality learning, character development, and biblical values to children in underserved communities. Students receive tuition support, uniforms, books, and nutrition.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg',
    stats: { primary: 'Primary Level', focus: 'Literacy & Faith' }
  },
  {
    name: 'Youth Mentorship & STEM Preparation',
    sub: 'Leadership & Digital Literacy',
    desc: 'Preparing young minds through computer skills, mathematics, problem-solving, and leadership mentorship to equip them for secondary and higher academic success.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.36.49_1_hfkjdl.jpg',
    stats: { primary: 'Secondary Level', focus: 'STEM & Character' }
  },
  {
    name: 'TRC Zero Dropout Fund',
    sub: 'Academic Support',
    desc: 'Targeted support ensuring no student abandons education due to household poverty. We provide complete school supplies, tuition assistance, and family counseling.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.34.35_wvrgrz.jpg',
    stats: { primary: 'Community Level', focus: 'Material Grants' }
  }
];

const PATHWAY_STEPS = [
  {
    step: '01',
    label: 'Enrollment & Care',
    desc: 'Children from vulnerable households receive complete tuition support, learning supplies, and a warm learning environment.'
  },
  {
    step: '02',
    label: 'Academic Growth',
    desc: 'Mastering core subjects, literacy, and digital skills through quality teaching and interactive learning tools.'
  },
  {
    step: '03',
    label: 'Character Leadership',
    desc: 'Undergoing moral and scriptural mentorship to develop personal integrity, self-respect, and community dedication.'
  },
  {
    step: '04',
    label: 'Generational Impact',
    desc: 'Graduating as skilled, principled leaders who uplift their families and contribute meaningfully to society.'
  }
];

export default function EducationPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-24 text-[#1E293B]">
      
      {/* Education Hero */}
      <div className="relative h-[60vh] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg"
          alt="The Return Celebration Education Department"
          fill
          priority
          className="object-cover object-center opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-[#0E3975]/80 to-[#0E3975]/40 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-6">
          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest block font-bold bg-white/10 px-4 py-1 rounded-full w-fit mx-auto border border-white/15">
            TRC Department
          </span>
          <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white">Education Department</h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/90 max-w-2xl mx-auto mt-4 leading-relaxed font-sans">
            Empowering minds through knowledge, character mentorship, digital skills, and biblical values.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 text-left">
        
        {/* Philosophy */}
        <section className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
                Our Foundation
              </span>
              <h2 className="text-3xl font-display font-bold text-[#0E3975]">Education Philosophy</h2>
              <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light">
                At The Return Celebration, we believe education is one of the most effective tools for raising a generation that knows God and walks in divine purpose.
              </p>
              <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light">
                By providing student sponsorship, quality learning materials, and character mentorship, we enable young people to excel academically and grow into responsible, faith-filled leaders.
              </p>
            </div>
            <div className="lg:col-span-6 relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-neutral-200">
              <Image
                src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/KidsinclassStuding_ho9xap.jpg"
                alt="Students studying in classroom"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Programs */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Initiatives
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Department Programs</h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-3 font-light leading-relaxed">
              Cultivating intellectual and moral excellence through structured academic support.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {EDUCATION_PROGRAMS.map((prog, idx) => (
              <motion.div
                key={prog.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-[32px] overflow-hidden border border-neutral-200/80 hover:border-[#0E3975]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] bg-[#0E3975]">
                  <Image
                    src={prog.image}
                    alt={prog.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#0E3975]/90 backdrop-blur-md text-white text-[10px] font-mono px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#EAF2FC]" />
                    <span>{prog.stats.primary}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono tracking-wider text-[#0E3975] uppercase font-bold block">
                      {prog.sub}
                    </span>
                    <h3 className="text-lg sm:text-xl font-display font-bold text-[#0E3975] leading-tight">
                      {prog.name}
                    </h3>
                    <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed">
                      {prog.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center gap-2 text-xs font-mono font-medium text-[#0E3975]">
                    <span className="px-2.5 py-1 rounded-full bg-[#EAF2FC] text-[#0E3975] border border-[#0E3975]/15 text-[10px] font-bold">
                      Focus: {prog.stats.focus}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Success Journey */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              The Journey
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Student Growth Journey</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PATHWAY_STEPS.map((step) => (
              <div key={step.step} className="bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm hover:border-[#0E3975]/25 transition-all">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-3xl font-display font-bold text-[#0E3975]">{step.step}</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0E3975]" />
                </div>
                <h4 className="font-display font-bold text-[#0E3975] text-base mb-2">{step.label}</h4>
                <p className="text-[#64748B] text-xs leading-relaxed font-light font-sans">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0E3975] text-white rounded-[32px] p-8 sm:p-12 text-center shadow-2xl max-w-4xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 space-y-4">
            <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block">Support A Student</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">Empower A Child&apos;s Future</h2>
            <p className="text-[#EAF2FC]/90 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-sans font-light">
              Your partnership enables TRC to sponsor student tuition, supply learning materials, and mentor the next generation.
            </p>

            <div className="pt-4 flex justify-center">
              <button 
                onClick={() => {
                  const cBtn = document.querySelector('[id="partner-btn"]');
                  if (cBtn) (cBtn as HTMLElement).click();
                }} 
                className="inline-flex items-center gap-2 bg-[#EAF2FC] hover:bg-white text-[#0E3975] font-bold px-8 py-4 rounded-full text-sm shadow-md transition-all hover:scale-[1.03] cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-[#0E3975]" />
                <span>Partner With TRC</span>
              </button>
            </div>
          </div>
        </section>

      </div>

    </div>
  );
}
