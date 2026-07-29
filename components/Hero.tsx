'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowRight, BookOpen, Heart, ArrowDown, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onPartnerClick: () => void;
}

const HERO_IMAGES = [
  "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781172385/GoshenMission17.50.23_k7jqv6.jpg",
  "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/gosheCommityImageTogether_ruqudi.jpg",
  "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781259942/KidsinclassStuding_ho9xap.jpg",
  "https://res.cloudinary.com/dodxlcehh/image/upload/v1785353841/773d7f25-d1da-46a1-b6de-e7474551e5ff.png",
  "https://res.cloudinary.com/dodxlcehh/image/upload/q_auto/f_auto/v1781172386/GoshenMission17.50.24_1_kak8dy.jpg"
];

export default function Hero({ onExploreClick, onPartnerClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const { scrollY } = useScroll();
  
  // Subtle parallax effect on background
  const y = useTransform(scrollY, [0, 800], [0, 150]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0.2]);

  // Autoplay Slider logic - 6 seconds fade transition as specified
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx(prev => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx(prev => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx(prev => (prev + 1) % HERO_IMAGES.length);
  };

  return (
    <section 
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0E3975] text-white"
    >
      {/* Background Image Slider with Parallax & Smooth Fade */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <motion.div
              animate={{ scale: [1, 1.05] }}
              transition={{ duration: 6.5, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={HERO_IMAGES[currentIdx]}
                alt="Community members gathered - The Return Celebration"
                fill
                priority
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        
        {/* Dark Blue Gradient Overlay for TRC Identity */}
        <div 
          className="absolute inset-0 z-[1]" 
          style={{ backgroundImage: "linear-gradient(135deg, rgba(14,57,117,0.88), rgba(8,38,82,0.78))" }} 
        />
        <div 
          className="absolute inset-0 z-[1]" 
          style={{ backgroundImage: "linear-gradient(to top, rgba(14,57,117,0.96), transparent)" }} 
        />
      </motion.div>

      {/* Manual Slider Navigation Arrows */}
      <div className="absolute inset-x-4 sm:inset-x-8 top-1/2 -translate-y-1/2 z-20 flex justify-between pointer-events-none">
        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full border border-white/20 bg-black/20 hover:bg-white/20 text-white flex items-center justify-center focus:outline-none pointer-events-auto transition-all cursor-pointer backdrop-blur-md"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full border border-white/20 bg-black/20 hover:bg-white/20 text-white flex items-center justify-center focus:outline-none pointer-events-auto transition-all cursor-pointer backdrop-blur-md"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-between pt-36 pb-12">
        
        {/* Main Text Content Wrapper */}
        <div className="my-auto max-w-3xl text-left">
          {/* Tagline & Verse Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-[#EAF2FC]/15 border border-[#EAF2FC]/30 px-4 py-1.5 rounded-full text-[#EAF2FC] mb-4 text-xs sm:text-sm font-medium tracking-wide backdrop-blur-md"
          >
            <Quote className="w-3.5 h-3.5 text-[#EAF2FC]" />
            <span className="font-semibold text-white">Luke 15:24</span>
            <span className="opacity-40">|</span>
            <span className="uppercase tracking-[0.15em] text-[11px] font-mono">Because Every Return Deserves A Celebration</span>
          </motion.div>

          {/* Featured Scripture Quote */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-6 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 max-w-2xl text-left"
          >
            <p className="text-sm sm:text-base font-serif italic text-[#EAF2FC] font-medium leading-relaxed">
              &ldquo;For this son of mine was dead and is alive again; he was lost and is found.&rsquo; So they began to celebrate.&rdquo;
            </p>
            <span className="text-[11px] font-mono font-bold text-white/80 uppercase tracking-widest block mt-1.5">— Luke 15:24</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: 'spring', stiffness: 50 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white mb-6 leading-[1.1]"
          >
            Welcome to <br />
            <span className="text-[#EAF2FC] underline decoration-[#EAF2FC]/40 underline-offset-8">The Return Celebration</span> <span className="text-xl sm:text-3xl text-[#EAF2FC]/80 font-mono font-normal">(TRC)</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg sm:text-xl text-[#EAF2FC]/90 mb-10 leading-relaxed font-light"
          >
            Every celebration begins with a return. We exist to restore people to God&apos;s purpose through discipleship, education, economic empowerment and healthy living.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
          >
            {/* Primary Action Button: Learn More */}
            <button
              onClick={onExploreClick}
              className="bg-[#EAF2FC] hover:bg-white text-[#0E3975] font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2 text-sm shadow-[0_4px_20px_rgba(234,242,252,0.3)] transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer group"
            >
              <BookOpen className="w-4 h-4 group-hover:rotate-12 transition-transform text-[#0E3975]" />
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0E3975]" />
            </button>

            {/* Secondary Action Button: Partner With Us */}
            <button
              onClick={onPartnerClick}
              className="bg-transparent hover:bg-white/10 border border-[#EAF2FC]/40 text-white font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2 text-sm transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer group backdrop-blur-sm"
            >
              <Heart className="w-4 h-4 text-[#EAF2FC] fill-[#EAF2FC]/30 group-hover:scale-110 transition-transform" />
              <span>Partner With Us</span>
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator & Pillars Summary */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-t border-white/15 pt-8 gap-6 z-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 text-left">
            <div>
              <p className="text-[10px] font-mono tracking-widest text-[#EAF2FC]/70 uppercase mb-0.5">01. Fellowship</p>
              <p className="text-xs sm:text-sm font-semibold text-white font-display">Restoring God&apos;s Bond</p>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest text-[#EAF2FC]/70 uppercase mb-0.5">02. Education</p>
              <p className="text-xs sm:text-sm font-semibold text-white font-display">Knowledge & Wisdom</p>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest text-[#EAF2FC]/70 uppercase mb-0.5">03. Economy</p>
              <p className="text-xs sm:text-sm font-semibold text-white font-display">Financial Resilience</p>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest text-[#EAF2FC]/70 uppercase mb-0.5">04. Health</p>
              <p className="text-xs sm:text-sm font-semibold text-white font-display">Body as God&apos;s Temple</p>
            </div>
          </div>

          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-2 justify-center py-2 sm:py-0 self-center sm:self-auto">
            {HERO_IMAGES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIdx(index)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                  currentIdx === index 
                    ? 'bg-[#EAF2FC] w-6' 
                    : 'bg-white/30 hover:bg-white/50 w-2'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex items-center gap-2 text-[#EAF2FC]/80 text-xs self-start sm:self-auto cursor-pointer hover:text-white"
            onClick={() => {
              const el = document.getElementById('mission-vision');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="font-mono tracking-widest uppercase">Scroll Down</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#EAF2FC]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
