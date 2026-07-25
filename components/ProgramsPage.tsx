'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  Users, Shield, Sprout, CheckCircle2, HeartHandshake, BookOpen, 
  Trophy, Scale, Star, ArrowRight, Quote, Heart, MapPin, Target, Eye, Landmark
} from 'lucide-react';

const STORIES = [
  {
    id: "spiritual-growth",
    title: "Fellowship Department",
    tagline: "Restoring God's Bond & Discipleship",
    purpose: "Dedicated to restoring individuals into a living relationship with God through structured Bible studies, prayer assemblies, worship gatherings, and small group discipleship frameworks.",
    targetAudience: "Youth, young adults, families, and community members seeking spiritual grounding and purpose.",
    visionForGrowth: "To expand regional discipleship groups across communities and train 100+ peer mentors for spiritual care.",
    communityVoice: {
      text: "“Finding the Fellowship Department helped me reconnect with God. My character and family life have experienced a true celebration of renewal.”",
      author: "Fellowship Participant",
      role: "Youth Discipleship Leader"
    },
    activeLocations: ["Main Worship Assembly", "Regional Prayer Centers", "Youth Fellowship Groups"],
    photo: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.45.25_xayesw.jpg",
    metricValue: "1,200+",
    metricLabel: "Lives Discipled"
  },
  {
    id: "education",
    title: "Education Department",
    tagline: "Knowledge, Literacy & Biblical Values",
    purpose: "Preparing individuals through knowledge and biblical values. We offer literacy development, student sponsorship, digital learning tools, and character building programs.",
    targetAudience: "Primary and secondary school students, youth, and adult learners in underserved communities.",
    visionForGrowth: "Expanding student sponsorship programs to support over 1,000 pupils with complete tuition, books, and learning resources.",
    communityVoice: {
      text: "“Receiving educational support opened doors I thought were closed forever. Now I excel in my studies with confidence and faith.”",
      author: "Sponsorship Recipient",
      role: "Student Leader"
    },
    activeLocations: ["Primary School Hubs", "Community Learning Centers", "Digital Classrooms"],
    photo: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg",
    metricValue: "450+",
    metricLabel: "Students Supported"
  },
  {
    id: "economic-development",
    title: "Economic Development",
    tagline: "Financial Resilience & Family Self-Reliance",
    purpose: "Creating self-reliant and financially responsible families through small business incubators, vocational preparation, community savings groups, and financial literacy workshops.",
    targetAudience: "Vulnerable families, single parents, aspiring young entrepreneurs, and local cooperatives.",
    visionForGrowth: "Building an interconnected network of community savings circles supporting 2,000 self-sustaining family businesses.",
    communityVoice: {
      text: "“Through the economic development workshop and initial savings pool, I launched my small shop and now sustain my household independently.”",
      author: "Entrepreneur Beneficiary",
      role: "Local Business Owner"
    },
    activeLocations: ["Community Enterprise Centers", "Vocational Workshops", "Savings Union Offices"],
    photo: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.36.49_u3dgnq.jpg",
    metricValue: "350+",
    metricLabel: "Families Empowered"
  },
  {
    id: "citizen-first",
    title: "Body as God's Temple",
    tagline: "Health, Compassion & Community Wellbeing",
    purpose: "Promoting health, compassion and community wellbeing by honoring our bodies as temples of the Holy Spirit. We organize health outreach, sanitation support, elderly care, and practical family relief.",
    targetAudience: "Destitute elderly, vulnerable widows, young mothers, and families needing health and wellness support.",
    visionForGrowth: "Establishing clean wellness clinics and expanding community hygiene support across 50 remote villages.",
    communityVoice: {
      text: "“When illness struck, TRC provided medical guidance and compassionate care. They reminded us that our bodies are valuable in God's eyes.”",
      author: "Community Beneficiary",
      role: "Family Health Advocate"
    },
    activeLocations: ["Community Health Clinics", "Elderly Care Centers", "Family Relief Stations"],
    photo: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740270/Goshen23.42.01_cchqsy.jpg",
    secondaryPhoto: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781523214/support1_vosfao.jpg",
    metricValue: "800+",
    metricLabel: "Families Reached"
  }
];

export default function ProgramsPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 text-[#1E293B]">
      
      {/* Narrative Header */}
      <div className="relative h-[55vh] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740268/Goshen17.20.08_ppspib.jpg"
          alt="The Return Celebration Departments"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-[#0E3975]/85 to-[#0E3975]/50 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-[#EAF2FC] border border-[#0E3975]/20 px-4 py-1.5 rounded-full text-[#0E3975] mb-2 mx-auto"
          >
            <Quote className="w-3.5 h-3.5 text-[#0E3975]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider">Luke 15:24</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-white">
            Our Key Departments
          </h1>
          <p className="text-sm sm:text-base font-light text-[#EAF2FC]/90 max-w-2xl mx-auto leading-relaxed font-sans">
            The Return Celebration serves individuals and communities through four dedicated departments designed to bring holistic restoration and spiritual joy.
          </p>
        </div>
      </div>

      {/* Storytelling Modules */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 space-y-24">
        {STORIES.map((prog, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.section
              key={prog.id}
              id={prog.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className="bg-white rounded-[32px] border border-neutral-200/70 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden text-left"
            >
              <div className="grid lg:grid-cols-12 gap-0">
                
                {/* Photo Side */}
                <div className={`lg:col-span-6 relative h-[300px] sm:h-[450px] w-full bg-[#0E3975] ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  {'secondaryPhoto' in prog && prog.secondaryPhoto ? (
                    <div className="grid grid-cols-2 h-full w-full gap-0.5">
                      <div className="relative h-full w-full">
                        <Image
                          src={prog.photo}
                          alt={prog.title}
                          fill
                          sizes="(max-width: 768px) 50vw, 275px"
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="relative h-full w-full">
                        <Image
                          src={prog.secondaryPhoto as string}
                          alt={`${prog.title} details`}
                          fill
                          sizes="(max-width: 768px) 50vw, 275px"
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={prog.photo}
                      alt={prog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/80 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Metric Ribbon */}
                  <div className="absolute bottom-6 left-6 right-6 bg-[#0E3975]/90 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-white flex items-center justify-between shadow-xl">
                    <div>
                      <span className="text-[10px] font-mono tracking-wider text-[#EAF2FC]/80 uppercase font-bold block">Impact Measured</span>
                      <span className="text-sm font-display font-medium text-[#EAF2FC]">{prog.metricLabel}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl sm:text-3xl font-display font-bold text-white block leading-none">{prog.metricValue}</span>
                    </div>
                  </div>
                </div>

                {/* Narrative Side */}
                <div className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-8 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  
                  {/* Top Tagline & Title */}
                  <div className="space-y-3">
                    <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
                      {prog.tagline}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975] tracking-tight">
                      {prog.title}
                    </h2>
                  </div>

                  {/* Program Purpose and Strategy */}
                  <div className="space-y-4">
                    <div className="flex gap-2.5 items-start">
                      <Target className="w-4 h-4 text-[#0E3975] mt-1 flex-shrink-0" />
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-bold block">Core Purpose</span>
                        <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light mt-1">
                          {prog.purpose}
                        </p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100">
                      <div className="flex gap-2.5">
                        <Users className="w-4 h-4 text-[#0E3975] mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] font-bold block">Target Audience</span>
                          <span className="text-[#0E3975] text-[11px] font-semibold leading-relaxed block mt-1">
                            {prog.targetAudience}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2.5">
                        <Eye className="w-4 h-4 text-[#0E3975] mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] font-bold block">Growth Vision</span>
                          <span className="text-[#0E3975] text-[11px] font-semibold leading-relaxed block mt-1">
                            {prog.visionForGrowth}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Active Locations Ribbon */}
                  <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-neutral-200/60 flex flex-wrap gap-2 items-center">
                    <MapPin className="w-4 h-4 text-[#0E3975] flex-shrink-0" />
                    <span className="text-[10px] font-mono tracking-wider uppercase text-[#64748B] font-bold">Scope:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {prog.activeLocations.map((loc, idx) => (
                        <span key={idx} className="bg-white border border-neutral-200 text-[#0E3975] text-[10px] px-2.5 py-0.5 rounded-full font-medium font-sans">
                          {loc}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Community Testimony */}
                  <div className="bg-[#EAF2FC]/50 border-l-[3px] border-[#0E3975] p-5 pl-6 rounded-r-2xl italic relative">
                    <Quote className="absolute top-3 right-4 w-10 h-10 text-[#0E3975]/10 rotate-180 pointer-events-none" />
                    <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-serif font-light mb-2">
                      {prog.communityVoice.text}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono uppercase font-bold text-[#0E3975]">{prog.communityVoice.author}</span>
                      <span className="text-[9px] text-[#64748B] font-mono">— {prog.communityVoice.role}</span>
                    </div>
                  </div>

                </div>

              </div>
            </motion.section>
          );
        })}
      </div>

      {/* Partner CTA */}
      <section className="bg-[#0E3975] text-white rounded-[32px] p-8 sm:p-12 max-w-6xl mx-auto px-4 relative overflow-hidden text-center shadow-2xl mt-24">
        <div className="absolute top-0 left-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest block font-bold">Partner With TRC</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">Celebrate Every Return With Us</h2>
          
          <p className="text-[#EAF2FC]/90 text-xs sm:text-sm leading-relaxed font-light font-sans">
            Your partnership empowers the Fellowship, Education, Economic Development, and Body as God&apos;s Temple departments to reach more lives and communities.
          </p>

          <div className="pt-2">
            <button 
              onClick={() => {
                const cBtn = document.querySelector('[id="partner-btn"]');
                if (cBtn) (cBtn as HTMLElement).click();
              }} 
              className="inline-flex items-center gap-2 bg-[#EAF2FC] hover:bg-white text-[#0E3975] font-bold px-8 py-4 rounded-full text-sm shadow-md transition-all hover:scale-[1.03] cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-[#0E3975]" />
              <span>Partner With TRC</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
