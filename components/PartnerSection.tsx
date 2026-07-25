'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { HeartHandshake, ExternalLink, ArrowRight, ShieldCheck, Users2 } from 'lucide-react';

interface PartnerSectionProps {
  onPartnerClick: () => void;
  onLinkClick: (page: string) => void;
}

export default function PartnerSection({ onPartnerClick, onLinkClick }: PartnerSectionProps) {
  return (
    <section id="partners-alliance" className="py-24 bg-white relative overflow-hidden border-t border-b border-neutral-200/60 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Kingdom Alliances
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight mb-4">
            Official Ministry &amp; Church Partners
          </h2>
          <p className="text-[#64748B] font-light text-sm sm:text-base leading-relaxed font-sans">
            We collaborate with churches and strategic partners that share our vision of spiritual restoration and community development.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Partner Column: The Point Church */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#FAF9F6] border border-neutral-200/80 rounded-[32px] p-8 sm:p-10 shadow-sm hover:border-[#0E3975]/30 transition-all duration-300 relative group text-left">
              <div className="absolute top-6 right-6 text-[#64748B] group-hover:text-[#0E3975] transition-colors">
                <ExternalLink className="w-4 h-4" />
              </div>

              {/* Logo Area */}
              <div className="mb-8 flex items-center justify-start">
                <a 
                  href="https://www.thepointlewiston.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative w-48 h-16 block hover:scale-102 transition-transform duration-300"
                >
                  <Image
                    src="https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781521345/wtp-logo_orig_iv5ue2.png"
                    alt="The Point Church Logo"
                    fill
                    sizes="192px"
                    className="object-contain object-left"
                    referrerPolicy="no-referrer"
                  />
                </a>
              </div>

              {/* Description */}
              <div className="space-y-4 text-left">
                <h3 className="text-xl font-display font-bold text-[#0E3975] flex items-center gap-2">
                  The Point Church
                  <span className="text-[10px] bg-[#EAF2FC] text-[#0E3975] border border-[#0E3975]/15 font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-full uppercase">
                    Partner
                  </span>
                </h3>
                <p className="text-[#475569] font-light text-xs sm:text-sm leading-relaxed font-sans">
                  The Point Church is a faith-centered community collaborating with The Return Celebration (TRC) to bring spiritual hope, student sponsorships, and community care to families.
                </p>
                
                <div className="pt-4 border-t border-neutral-200">
                  <a 
                    href="https://www.thepointlewiston.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#0E3975] font-bold hover:underline"
                  >
                    <span>Visit website</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Become a Partner Call to Action Column */}
          <div className="lg:col-span-6 space-y-8 text-left lg:pl-6">
            <div className="space-y-4">
              <div className="inline-flex p-3 bg-[#EAF2FC] text-[#0E3975] rounded-2xl border border-[#0E3975]/15">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975]">
                Become A Partner With TRC
              </h3>
              <p className="text-[#475569] font-light text-xs sm:text-sm leading-relaxed font-sans">
                We welcome local churches, organizations, and individuals to join us in supporting spiritual growth, education, economic empowerment, and community health.
              </p>
              <p className="text-[#475569] font-light text-xs sm:text-sm leading-relaxed font-sans">
                By partnering with The Return Celebration, you help sponsor student tuition, supply seed capital for family micro-ventures, and support holistic community care.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => onLinkClick('contact')}
                className="bg-[#0E3975] hover:bg-[#082652] text-white font-bold px-8 py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-md duration-300 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Become A Partner</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={onPartnerClick}
                className="bg-[#EAF2FC] hover:bg-white text-[#0E3975] border border-[#0E3975]/20 font-bold px-8 py-3.5 rounded-full text-xs sm:text-sm transition-all duration-300 cursor-pointer"
              >
                <span>Partner Form</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 mt-4 border-t border-neutral-100">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0E3975]" />
                <span className="text-[11px] font-bold text-[#0E3975]">Transparent Stewardship</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Users2 className="w-4 h-4 text-[#0E3975]" />
                <span className="text-[11px] font-bold text-[#0E3975]">Kingdom Collaboration</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
