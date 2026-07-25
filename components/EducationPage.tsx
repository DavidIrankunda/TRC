'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Sparkles, Heart, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';

const EDUCATION_PROGRAMS = [
  {
    title: 'Zero Child Dropout Initiative',
    badge: 'Scholarships & Support',
    description: 'Providing scholarships, sponsorships, and educational support to talented children from vulnerable families, ensuring access to quality education.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg',
    highlights: ['Tuition Sponsorship', 'School Supplies & Books', 'Family Support', 'Academic Guidance']
  },
  {
    title: 'Goshen English Pathway',
    badge: 'Language & Communication',
    description: 'Equipping students with practical English communication skills, enabling them to access global opportunities and confidently engage with the wider world.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/KidsinclassStuding_ho9xap.jpg',
    highlights: ['Conversational Practice', 'Public Speaking Skills', 'Global Opportunities', 'Reading & Writing']
  },
  {
    title: 'High School Outreaches',
    badge: 'Mentorship & Values',
    description: 'School-based programs inspiring students through biblical values, servant leadership, life skills, purity, career guidance, and positive decision-making.',
    image: 'https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.36.49_1_hfkjdl.jpg',
    highlights: ['Servant Leadership', 'Career Counseling', 'Purity & Life Skills', 'Biblical Foundations']
  }
];

export default function EducationPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-20 text-left font-sans">
      
      {/* Hero Header */}
      <div className="relative h-[65vh] pt-24 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg"
          alt="Education Department Classroom Learning"
          fill
          priority
          className="object-cover object-center opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975] via-[#0E3975]/60 to-transparent z-0" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/20 text-[#EAF2FC] text-xs font-mono font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#EAF2FC]" />
            <span>Genesis 2:16–17</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white leading-tight"
          >
            Education Department
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl font-light text-[#EAF2FC]/90 max-w-2xl mx-auto leading-relaxed"
          >
            Equipping individuals with knowledge, character, and practical skills that prepare them for lifelong success while honouring God.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Intro Section */}
        <section className="bg-white rounded-[32px] p-8 sm:p-14 border border-neutral-200/80 shadow-sm space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3.5 py-1 rounded-full w-fit border border-[#0E3975]/15">
                Department Overview
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] leading-tight">
                Building A Generation Through Education
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-light font-sans">
                The Education Department exists to provide opportunities that develop knowledge, character, confidence, and practical skills. Through education support and mentorship, we help individuals discover their God-given potential.
              </p>
              <div className="p-4 bg-[#EAF2FC]/60 border border-[#0E3975]/15 rounded-2xl flex items-center gap-3">
                <Compass className="w-5 h-5 text-[#0E3975] shrink-0" />
                <p className="text-xs sm:text-sm font-semibold text-[#0E3975] font-display">
                  &ldquo;And the Lord God commanded the man, saying, Of every tree of the garden thou mayest freely eat...&rdquo; — Genesis 2:16–17
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-square sm:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-md border border-neutral-200 bg-[#0E3975]">
              <Image
                src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/KidsinclassStuding_ho9xap.jpg"
                alt="Children learning in classroom"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/60 via-transparent to-transparent" />
            </div>
          </div>
        </section>

        {/* Programs */}
        <section className="space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Core Initiatives
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
              Education Programs
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light leading-relaxed">
              Empowering students from early learning through secondary mentorship and communication pathways.
            </p>
          </div>

          <div className="space-y-16">
            {EDUCATION_PROGRAMS.map((prog, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={prog.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`bg-white rounded-[32px] overflow-hidden border border-neutral-200/80 shadow-sm p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    !isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`lg:col-span-6 relative aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#0E3975] shadow-md ${!isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <Image
                      src={prog.image}
                      alt={prog.title}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-neutral-200 text-[#0E3975] text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm">
                      <GraduationCap className="w-4 h-4 text-[#0E3975]" />
                      <span>{prog.badge}</span>
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-6 text-left ${!isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-2xl w-fit border border-[#0E3975]/15">
                      <BookOpen className="w-6 h-6" />
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975]">
                      {prog.title}
                    </h3>

                    <p className="text-[#475569] text-sm sm:text-base font-light leading-relaxed font-sans">
                      {prog.description}
                    </p>

                    <div className="pt-2 grid grid-cols-2 gap-2.5">
                      {prog.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs font-semibold text-[#0E3975] bg-[#FAF9F6] p-2.5 rounded-xl border border-neutral-200/70">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0E3975] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Education Impact Section */}
        <section className="bg-[#EAF2FC] rounded-[32px] p-8 sm:p-12 border border-[#0E3975]/15 text-center space-y-4">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-white px-4 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Generational Transformation
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975]">
            Education Impact
          </h2>
          <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Through education, TRC helps create a generation equipped with knowledge, faith and responsibility.
          </p>
        </section>

        {/* Ending CTA */}
        <section className="bg-[#0E3975] text-white border border-[#0E3975] rounded-[32px] p-8 sm:p-14 text-center shadow-xl max-w-5xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="p-3 bg-white/10 border border-white/20 rounded-full w-fit mx-auto text-white">
            <Heart className="w-6 h-6 fill-white text-white" />
          </div>

          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block bg-white/10 px-4 py-1 rounded-full w-fit mx-auto border border-white/15">
            Support Student Education
          </span>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Empower A Child&apos;s Future Today
          </h2>

          <p className="text-[#EAF2FC]/90 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Your partnership enables TRC to sponsor student tuition, supply learning materials, and mentor the next generation.
          </p>

          <div className="pt-4 flex justify-center">
            <a 
              href="#contact-form"
              onClick={() => {
                const el = document.getElementById('contact-form');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.hash = 'contact';
                }
              }} 
              className="inline-flex items-center gap-2 bg-[#EAF2FC] hover:bg-white text-[#0E3975] font-bold px-8 py-4 rounded-full text-sm shadow-xl transition-all hover:scale-[1.02] cursor-pointer group"
            >
              <Heart className="w-4 h-4 fill-[#0E3975] text-[#0E3975]" />
              <span>Partner With Education</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </section>

      </div>

    </div>
  );
}
