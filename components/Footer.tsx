'use client';

import Image from 'next/image';
import { Mail, Phone, MapPin, Heart, ArrowUp, Send, Facebook, Twitter, Instagram, ChevronRight, Quote } from 'lucide-react';

interface FooterProps {
  onLinkClick: (page: string) => void;
  onPartnerClick: () => void;
}

export default function Footer({ onLinkClick, onPartnerClick }: FooterProps) {
  
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-[#1E293B] border-t border-neutral-100 relative overflow-hidden">
      {/* Soft decorative visual gradients */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#0E3975]/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-[#EAF2FC]/30 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Grid Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Section 1: Brand & Character Identity */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div 
              className="flex items-center cursor-pointer group"
              onClick={() => onLinkClick('home')}
            >
              <div className="relative w-12 h-12 mr-3 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="https://res.cloudinary.com/dodxlcehh/image/upload/v1784979823/TRC_hbytj4.png"
                  alt="The Return Celebration (TRC) Logo"
                  fill
                  sizes="48px"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col font-display text-left">
                <span className="text-xl font-bold tracking-wide text-[#0E3975] group-hover:text-[#082652] transition-colors">
                  TRC
                </span>
                <span className="text-[10px] tracking-widest font-mono text-[#0E3975] -mt-1 uppercase font-bold">
                  The Return Celebration
                </span>
              </div>
            </div>

            <p className="text-[#64748B] text-xs sm:text-sm font-light leading-relaxed">
              The Return Celebration (TRC) is an international Christian ministry dedicated to restoring people into God&apos;s agenda through discipleship, education, economic empowerment, and holistic health.
            </p>

            {/* Tagline Badge */}
            <div className="bg-[#EAF2FC] border border-[#0E3975]/15 rounded-2xl p-4 flex items-center justify-between gap-3 max-w-sm">
              <Quote className="w-4 h-4 text-[#0E3975] shrink-0" />
              <span className="text-xs text-[#0E3975] font-semibold leading-snug">
                Because Every Return Deserves A Celebration (Luke 15:24)
              </span>
            </div>
          </div>

          {/* Section 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold text-[#0E3975] uppercase tracking-wider relative pb-2 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-6 after:bg-[#0E3975]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light text-left text-[#475569]">
              {[
                { label: 'About', value: 'about' },
                { label: 'Departments', value: 'spiritual-growth' },
                { label: 'Partner With Us', value: 'partner' },
                { label: 'Contact', value: 'contact' }
              ].map((link) => (
                <li key={link.value} className="text-left">
                  <button
                    onClick={() => {
                      if (link.value === 'partner') {
                        onPartnerClick();
                      } else {
                        onLinkClick(link.value);
                      }
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#0E3975] text-[#475569] transition-colors flex items-center gap-1 cursor-pointer text-left duration-200"
                  >
                    <ChevronRight className="w-3 h-3 text-[#0E3975]" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Strategic Departments */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold text-[#0E3975] uppercase tracking-wider relative pb-2 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-6 after:bg-[#0E3975]">
              Departments
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light text-left text-[#475569]">
              {[
                { label: 'Fellowship', value: 'spiritual-growth' },
                { label: 'Education', value: 'education' },
                { label: 'Economic Development', value: 'economic-development' },
                { label: 'Body As God\'s Temple', value: 'citizen-first' }
              ].map((link, idx) => (
                <li key={idx} className="text-left">
                  <button
                    onClick={() => {
                      onLinkClick(link.value);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#0E3975] text-[#475569] transition-colors flex items-center gap-1 cursor-pointer text-left duration-200"
                  >
                    <ChevronRight className="w-3 h-3 text-[#0E3975]" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 4: Contact & Follow Us */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold text-[#0E3975] uppercase tracking-wider relative pb-2 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-6 after:bg-[#0E3975]">
              Follow Us
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm font-light text-left text-[#475569]">
              <li className="flex gap-2.5 text-left items-start">
                <MapPin className="w-4 h-4 text-[#0E3975] flex-shrink-0 mt-0.5" />
                <span className="leading-snug">The Return Celebration Ministry International Headquarters</span>
              </li>
              <li className="flex gap-2.5 text-left items-start">
                <Mail className="w-4 h-4 text-[#0E3975] flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:info@thereturncelebration.org" className="hover:text-[#0E3975] hover:underline">info@thereturncelebration.org</a>
                </div>
              </li>
            </ul>

            <div className="pt-2 flex items-center gap-3">
              <a href="#" className="p-2.5 bg-[#EAF2FC] hover:bg-[#0E3975] text-[#0E3975] hover:text-white rounded-full transition-colors border border-[#0E3975]/15" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-[#EAF2FC] hover:bg-[#0E3975] text-[#0E3975] hover:text-white rounded-full transition-colors border border-[#0E3975]/15" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-[#EAF2FC] hover:bg-[#0E3975] text-[#0E3975] hover:text-white rounded-full transition-colors border border-[#0E3975]/15" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-1">
              <button
                onClick={onPartnerClick}
                className="inline-flex items-center gap-2 bg-[#0E3975] hover:bg-[#082652] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 fill-white shrink-0" />
                <span>Partner With Us</span>
              </button>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 text-xs text-[#64748B]">
          
          <div className="flex items-center gap-1.5 flex-wrap justify-center text-center">
            <span>© {new Date().getFullYear()} The Return Celebration (TRC). All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-[#0E3975] font-semibold">Because Every Return Deserves A Celebration</span>
          </div>

          {/* Scroll to Top */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleScrollTop}
              className="bg-[#EAF2FC] hover:bg-[#0E3975] hover:text-white border border-[#0E3975]/20 rounded-full p-2.5 transition-all cursor-pointer text-[#0E3975] shadow-sm"
              aria-label="Scroll to Top"
            >
              <ArrowUp className="w-3.5 h-3.5 font-bold" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
