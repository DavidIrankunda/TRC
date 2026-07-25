'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Quote, Heart, CheckCircle2, Star, Award, Compass, HeartHandshake, Eye, MapPin, Sparkles } from 'lucide-react';

const STORIES = [
  {
    name: "Restoration Story",
    tag: 'Body as God\'s Temple Beneficiary',
    desc: "A vulnerable family faced extreme hardship and illness until TRC's Body as God's Temple department provided health guidance, practical household support, and compassionate care. Today, the family is restored in health and connected with the Fellowship Department.",
    quote: "TRC came into our home with real love and practical health support. They showed us that every life is valuable in God's eyes.",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740271/Goshen23.41.16_ebaczx.jpg"
  },
  {
    name: "Youth Educational & Character Journey",
    tag: 'Education Department',
    desc: "A young learner struggling with school attendance and lack of learning materials was enrolled in TRC's educational support program. Equipped with supplies, tuition sponsorship, and mentorship, the student now achieves top marks.",
    quote: "The Education Department opened my mind to what is possible through faith and hard work. Today I study with confidence and joy.",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740268/Goshen17.20.08_ppspib.jpg"
  }
];

const TESTIMONIALS = [
  {
    quote: "Participating in TRC Fellowship meetings helped me discover my true purpose and build strong Christian character.",
    author: "Fellowship Youth Leader",
    info: "Discipleship Program"
  },
  {
    quote: "Seeing the Economic Development department support family savings circles has drastically increased self-reliance in our community.",
    author: "Community Representative",
    info: "Local Advisory Council"
  },
  {
    quote: "The Body as God's Temple department brings health awareness, nutrition guidance, and genuine spiritual care to families.",
    author: "Health Outreach Volunteer",
    info: "TRC Health Initiative"
  }
];

const DEPARTMENT_IMPACTS = [
  {
    department: "Fellowship & Education",
    coordinates: "Spiritual & Academic Growth",
    description: "Building strong spiritual foundations through discipleship, prayer groups, character development, and academic learning tools.",
    housingCount: "1,200+ Discipled",
    educationStat: "450+ Students Supported"
  },
  {
    department: "Economic & Health",
    coordinates: "Family Self-Reliance & Wellbeing",
    description: "Promoting family financial stability through micro-savings, vocational skills, health outreach, and practical care.",
    housingCount: "350+ Businesses",
    educationStat: "800+ Families Reached"
  }
];

export default function ImpactPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-24 text-[#1E293B]">
      
      {/* Narrative Header */}
      <div className="relative h-[55vh] pt-20 w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white">
        <Image
          src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen17.26.22_jqcs5c.jpg"
          alt="The Return Celebration Community Impact"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-[#0E3975]/85 to-[#0E3975]/40 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-[#EAF2FC] border border-[#0E3975]/20 px-4 py-1.5 rounded-full text-[#0E3975] mb-2 mx-auto"
          >
            <Heart className="w-3.5 h-3.5 fill-[#0E3975]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider">Luke 15:24</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-white">
            Our Ministry Impact
          </h1>
          <p className="text-xs sm:text-sm font-light text-[#EAF2FC]/90 max-w-2xl mx-auto leading-relaxed font-sans mt-4">
            We measure our success by single lives restored to God, families empowered in self-reliance, and young leaders walking in divine purpose.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 text-left">
        
        {/* Lives Being Transformed */}
        <section id="lives-transformed" className="space-y-12 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Stories of Restoration
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Lives Being Transformed</h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light mt-2 leading-relaxed">
              Read accounts from individuals and families whose lives have been renewed through TRC departments.
            </p>
          </div>

          <div className="space-y-16">
            {STORIES.map((story, idx) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                
                {/* Photo Side */}
                <div className={`lg:col-span-5 relative aspect-square sm:aspect-[4/5] rounded-2xl overflow-hidden shadow-md ${idx % 2 === 1 ? 'lg:order-last' : ''} bg-[#0E3975]`}>
                  <Image
                    src={story.image}
                    alt={story.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E3975]/60 to-transparent" />
                </div>

                {/* Text Side */}
                <div className="lg:col-span-7 space-y-6">
                  <span className="text-[#0E3975] font-mono text-[10px] tracking-widest uppercase font-bold block px-3 py-1 bg-[#EAF2FC] rounded-full w-fit border border-[#0E3975]/15">
                    {story.tag}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975] tracking-tight">
                    {story.name}
                  </h3>

                  <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-light">
                    {story.desc}
                  </p>

                  {/* Testimony Quote Container */}
                  <div className="bg-[#FAF9F6] rounded-2xl p-6 border border-neutral-200 italic text-[#475569] text-xs sm:text-sm leading-relaxed relative font-serif">
                    <Quote className="absolute top-2 right-4 w-10 h-10 text-[#0E3975]/10 rotate-180 pointer-events-none" />
                    <p>&ldquo;{story.quote}&rdquo;</p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center gap-1.5 text-xs text-[#64748B] font-mono font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#0E3975]" />
                    <span>Verified TRC Beneficiary Account</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </section>

        {/* Areas Of Impact */}
        <section id="areas-of-impact" className="bg-[#0E3975] text-white rounded-[32px] p-8 sm:p-12 relative overflow-hidden shadow-2xl scroll-mt-24 space-y-12">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="text-center max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block">Department Dimensions</span>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight">Core Impact Focus</h2>
            <p className="text-xs sm:text-sm text-[#EAF2FC]/80 font-light leading-relaxed">
              Serving communities through integrated spiritual, educational, economic, and health frameworks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            {DEPARTMENT_IMPACTS.map((dist, idx) => (
              <div 
                key={idx}
                className="bg-white/10 border border-white/15 rounded-2xl p-8 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#EAF2FC]">
                    <MapPin className="w-4 h-4 text-[#EAF2FC]" />
                    <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#EAF2FC]">{dist.coordinates}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white">{dist.department}</h3>
                  <p className="text-[#EAF2FC]/90 text-xs sm:text-sm font-light leading-relaxed font-sans">{dist.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10 text-center">
                  <div className="bg-white/10 p-3 rounded-xl border border-white/10">
                    <span className="text-[10px] font-mono tracking-wider text-[#EAF2FC]/80 uppercase block mb-1">Reach</span>
                    <span className="text-sm font-bold font-display text-white">{dist.housingCount}</span>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl border border-white/10">
                    <span className="text-[10px] font-mono tracking-wider text-[#EAF2FC]/80 uppercase block mb-1">Outreach</span>
                    <span className="text-sm font-bold font-display text-[#EAF2FC]">{dist.educationStat}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Field Testimonials */}
        <section id="programs-action" className="space-y-12 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Field Testimonials
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Voices From The Field</h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-light mt-2 leading-relaxed">
              Updates and reflections from participants across TRC departments.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test, idx) => (
              <motion.div
                key={test.author}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-neutral-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
              >
                <Quote className="text-[#0E3975]/10 w-8 h-8 absolute top-6 right-6" />
                <p className="text-[#475569] text-xs sm:text-sm italic leading-relaxed mb-6 font-serif pt-4">
                  &ldquo;{test.quote}&rdquo;
                </p>

                <div className="pt-4 border-t border-neutral-100 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-[#EAF2FC] text-[#0E3975] text-xs font-mono font-bold flex items-center justify-center">
                    {test.author[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0E3975]">{test.author}</h4>
                    <p className="text-[10px] font-mono uppercase text-[#64748B] mt-0.5">{test.info}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>

    </div>
  );
}
