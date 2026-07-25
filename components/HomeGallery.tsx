'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Heart, ArrowRight } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    title: "Children Worship Gathering",
    category: "Education & Youth",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781522312/KidsRwanaga_cqdcwl.jpg",
    desc: "Child praise gatherings and mentorship in community hubs."
  },
  {
    title: "Classroom Learning Hub",
    category: "Education Department",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/KidsinclassStuding_ho9xap.jpg",
    desc: "Providing textbooks and computer hours to boost student literacy."
  },
  {
    title: "Fellowship Assembly",
    category: "Fellowship Department",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.45.25_xayesw.jpg",
    desc: "Community worship and Bible study assemblies."
  },
  {
    title: "Community Savings Circle",
    category: "Economic Development",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/v1782833572/savingGroup_deoi8z.jpg",
    desc: "Self-reliant saving groups supporting family trade ventures."
  },
  {
    title: "Single Mother Mentorship",
    category: "Economic Development",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740271/Goshen23.41.16_ebaczx.jpg",
    desc: "Tailoring and small trade grants for vulnerable mothers."
  },
  {
    title: "Family Housing Support",
    category: "Body as God's Temple",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781523214/support_rf0xwp.jpg",
    desc: "Constructing and restoring homes for families in shelter need."
  },
  {
    title: "Child Nutrition & Care",
    category: "Body as God's Temple",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259941/BestKidsGoshen_qxbl8a.jpg",
    desc: "Regular nutrition distributions and health checkups for children."
  },
  {
    title: "Eldercare Compassion",
    category: "Body as God's Temple",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1780740269/Goshen23.44.22_mwpt2c.jpg",
    desc: "Providing essential food supplies and visits for elderly citizens."
  },
  {
    title: "Youth Athletic Training",
    category: "Body as God's Temple",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/v1782829995/fcgoshen_tcpzj5.jpg",
    desc: "Building character, physical health, and sportsmanship."
  },
  {
    title: "Leadership Workshop",
    category: "Fellowship Department",
    image: "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/goshenPasterTraining_aveyry.jpg",
    desc: "Equipping community leaders with biblical values and integrity."
  }
];

export default function HomeGallery() {
  const [isPausedRow1, setIsPausedRow1] = useState(false);
  const [isPausedRow2, setIsPausedRow2] = useState(false);

  const halfLength = Math.ceil(GALLERY_ITEMS.length / 2);
  const row1Items = GALLERY_ITEMS.slice(0, halfLength);
  const row2Items = GALLERY_ITEMS.slice(halfLength);

  return (
    <section id="gallery" className="py-24 bg-[#FAF9F6] relative overflow-hidden text-left border-t border-b border-neutral-200/60 font-sans">
      
      <style>{`
        @keyframes marquee-ltr {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0%, 0, 0); }
        }
        @keyframes marquee-rtl {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-marquee-ltr {
          display: flex;
          width: max-content;
          animation: marquee-ltr 75s linear infinite;
        }
        .animate-marquee-rtl {
          display: flex;
          width: max-content;
          animation: marquee-rtl 75s linear infinite;
        }
        .marquee-container:hover .animate-marquee-ltr,
        .marquee-container:hover .animate-marquee-rtl {
          animation-play-state: paused;
        }
      `}</style>

      {/* Header Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center gap-1.5 bg-[#EAF2FC] border border-[#0E3975]/15 px-3 py-1 rounded-full text-[#0E3975] mb-3">
          <Heart className="w-3.5 h-3.5 fill-[#0E3975]" />
          <span className="text-[10px] font-mono tracking-widest font-bold uppercase">Ministry Gallery</span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight">
          The Return Celebration Gallery
        </h2>
        
        <p className="text-[#64748B] text-xs sm:text-sm font-light max-w-xl mx-auto mt-3 leading-relaxed">
          Moments of fellowship, educational empowerment, family economic support, and community wellbeing in action.
        </p>
      </div>

      {/* Marquees Showcase Row Container */}
      <div className="w-full space-y-6">
        
        {/* ROW 1: LEFT → RIGHT */}
        <div 
          className="marquee-container overflow-hidden w-full py-2 cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPausedRow1(true)}
          onMouseLeave={() => setIsPausedRow1(false)}
        >
          <div 
            className="animate-marquee-ltr"
            style={{ animationPlayState: isPausedRow1 ? 'paused' : 'running' }}
          >
            {[...row1Items, ...row1Items].map((item, idx) => (
              <div
                key={`row1-${idx}`}
                className="w-[280px] sm:w-[320px] mr-6 flex-shrink-0 group relative bg-white border border-neutral-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E3975]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover transition-all duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[9px] font-mono tracking-widest text-[#0E3975] font-bold uppercase bg-white border border-neutral-200 shadow-sm px-2.5 py-1 rounded-xl">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between text-left space-y-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#0E3975] group-hover:text-[#082652] transition-colors duration-200">
                      {item.title}
                    </h4>
                    <p className="text-[11px] leading-relaxed text-[#64748B] font-light mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: RIGHT → LEFT */}
        <div 
          className="marquee-container overflow-hidden w-full py-2 cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPausedRow2(true)}
          onMouseLeave={() => setIsPausedRow2(false)}
        >
          <div 
            className="animate-marquee-rtl"
            style={{ animationPlayState: isPausedRow2 ? 'paused' : 'running' }}
          >
            {[...row2Items, ...row2Items].map((item, idx) => (
              <div
                key={`row2-${idx}`}
                className="w-[280px] sm:w-[320px] mr-6 flex-shrink-0 group relative bg-white border border-neutral-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E3975]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover transition-all duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[9px] font-mono tracking-widest text-[#0E3975] font-bold uppercase bg-white border border-neutral-200 shadow-sm px-2.5 py-1 rounded-xl">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between text-left space-y-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#0E3975] group-hover:text-[#082652] transition-colors duration-200">
                      {item.title}
                    </h4>
                    <p className="text-[11px] leading-relaxed text-[#64748B] font-light mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
