'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, ChevronRight, ChevronDown, Compass, Shield, BookOpen, Landmark, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useDonateModal } from '@/components/DonateContext';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onPartnerClick: () => void;
}

const NAV_ITEMS = [
  { label: 'About', value: 'about' },
  { label: 'Ministries', value: 'departments' },
  { label: 'Contact', value: 'contact' },
];

const MEGA_MENUS: Record<string, any> = {
  departments: [
    {
      title: "Education Development Ministry",
      description: "Equipping minds with godly wisdom, scholarship support and English pathway guidance.",
      link: "education",
      icon: BookOpen
    },
    {
      title: "Spiritual Development Ministry",
      description: "Restoring people into fellowship with God through worship, discipleship and Bible study.",
      link: "spiritual-growth",
      icon: Compass
    },
    {
      title: "Economic Empowerment Ministry",
      description: "Empowering families through Christian micro-capital, entrepreneurship and job skills.",
      link: "economic-development",
      icon: Landmark
    },
    {
      title: "Health & Physical Development Ministry",
      description: "Promoting physical health, dignified home construction and youth athletics.",
      link: "citizen-first",
      icon: Shield
    }
  ]
};

export default function Navbar({ activePage, setActivePage, onPartnerClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>('departments');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollTarget, setScrollTarget] = useState<{ id: string; block: ScrollIntoViewOptions['block'] } | null>(null);
  const { openDonateModal } = useDonateModal();

  // Monitor Scroll Progress & Sticky Layout Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Safe side-effect polling for smooth scrolling and elements matching
  useEffect(() => {
    if (!scrollTarget) return;

    const startTime = Date.now();
    const interval = setInterval(() => {
      const element = document.getElementById(scrollTarget.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: scrollTarget.block });
        clearInterval(interval);
        setScrollTarget(null);
      } else if (Date.now() - startTime > 3000) {
        if (scrollTarget.id === 'gallery') {
          window.scrollTo({ top: document.body.scrollHeight - 2000, behavior: 'smooth' });
        }
        clearInterval(interval);
        setScrollTarget(null);
      }
    }, 50);

    return () => {
      clearInterval(interval);
    };
  }, [scrollTarget]);

  const handleProgramItemClick = (item: any) => {
    setHoveredMenu(null);
    setIsMobileMenuOpen(false);
    if (item.link === 'education') {
      setActivePage('education');
    } else if (item.link === 'economic-development') {
      setActivePage('economic-development');
    } else if (item.link === 'spiritual-growth') {
      setActivePage('spiritual-growth');
    } else if (item.link === 'citizen-first') {
      setActivePage('citizen-first');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (page: string, subItem?: string) => {
    setIsMobileMenuOpen(false);

    if (page === 'partner') {
      setHoveredMenu(null);
      setActivePage('partner');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'departments' || page === 'programs') {
      setHoveredMenu(prev => prev === 'departments' ? null : 'departments');
      return;
    }

    setHoveredMenu(null);

    if (page === 'gallery') {
      setActivePage('gallery');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'about') {
      setActivePage('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActivePage(page);

    if (subItem) {
      const formattedId = subItem.toLowerCase().replace(/[^a-z0-9]/g, '-');
      setScrollTarget({ id: formattedId, block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[4px] bg-[#0E3975] z-[60] transition-all duration-100 ease-out shadow-md"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Outside backdrop for touch/click outside to dismiss dropdown */}
      {hoveredMenu && (
        <div 
          className="fixed inset-0 z-30 bg-black/10"
          onClick={() => setHoveredMenu(null)}
        />
      )}

      {/* Primary Header Glassmorphic Wrapper */}
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out w-full border-b px-4 sm:px-6 lg:px-10 py-2.5 sm:py-3',
          'bg-[rgba(255,255,255,0.95)] backdrop-blur-md border-[rgba(0,0,0,0.06)] shadow-[0_4px_30px_rgba(0,0,0,0.08)]'
        )}
      >
        <div className="max-w-7xl mx-auto w-full relative">
          <div className="flex items-center justify-between gap-2 lg:gap-4 h-14">
            {/* Brand Logo */}
            <div 
              className="flex items-center cursor-pointer group shrink-0"
              onClick={() => {
                setHoveredMenu(null);
                setActivePage('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="relative h-10 sm:h-11 lg:h-12 w-28 sm:w-32 lg:w-40 transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="https://res.cloudinary.com/dodxlcehh/image/upload/v1788986102/tcmLogo_jx5fqb.png"
                  alt="TCM"
                  fill
                  sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 160px"
                  priority
                  className="object-contain object-left"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Tablet & Desktop Navigation Menu Links */}
            <nav className="hidden md:flex items-center justify-center gap-1 lg:gap-2 h-full lg:absolute lg:left-1/2 lg:-translate-x-1/2">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.value || 
                  (item.value === 'departments' && ['education', 'economic-development', 'spiritual-growth', 'citizen-first'].includes(activePage));
                const hasMega = !!MEGA_MENUS[item.value];
                const isMenuOpen = hoveredMenu === item.value;
                
                return (
                  <div
                    key={item.value}
                    className="relative py-2 shrink-0"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (hasMega) {
                          setHoveredMenu(prev => prev === item.value ? null : item.value);
                        } else {
                          handleNavClick(item.value);
                        }
                      }}
                      className={cn(
                        'relative whitespace-nowrap px-3 lg:px-4 py-1.5 lg:py-2 text-[13px] lg:text-sm font-semibold tracking-wide transition-all rounded-full cursor-pointer flex items-center gap-1 lg:gap-1.5 border duration-300',
                        isActive || isMenuOpen
                          ? 'text-[#0E3975] bg-[#EAF2FC] border-[#0E3975]/30 shadow-sm shadow-[#0E3975]/10' 
                          : 'text-[#1E293B] hover:text-[#0E3975] hover:bg-[#EAF2FC]/50 border-transparent'
                      )}
                    >
                      <span>{item.label}</span>
                      {hasMega && (
                        <ChevronDown className={cn(
                          "w-3.5 h-3.5 transition-transform duration-300 opacity-70 text-[#0E3975] shrink-0",
                          isMenuOpen && "rotate-180 opacity-100"
                        )} />
                      )}
                    </button>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBubble"
                        className="absolute bottom-[-4px] left-3 right-3 lg:left-4 lg:right-4 h-[3px] rounded-full bg-[#0E3975] z-10 shadow-sm shadow-[#0E3975]/50"
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      />
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Tablet & Desktop Right Actions: Partner With Us & Donate */}
            <div className="hidden md:flex items-center gap-2 lg:gap-2.5 shrink-0">
              <button
                onClick={() => handleNavClick('partner')}
                className={cn(
                  'whitespace-nowrap px-3.5 lg:px-4 py-1.5 lg:py-2 text-[13px] lg:text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer border shrink-0',
                  activePage === 'partner'
                    ? 'bg-[#0E3975] text-white border-[#0E3975] ring-2 ring-[#0E3975]/30 shadow-sm'
                    : 'bg-[#EAF2FC] hover:bg-[#dce8f9] text-[#0E3975] border-[#0E3975]/20'
                )}
              >
                Partner With Us
              </button>
              <button
                type="button"
                onClick={() => {
                  setHoveredMenu(null);
                  openDonateModal();
                }}
                className="whitespace-nowrap px-3.5 lg:px-5 py-1.5 lg:py-2 text-[13px] lg:text-sm font-semibold rounded-full bg-[#0E3975] hover:bg-[#082652] text-white shadow-sm hover:shadow-md transition-all duration-300 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Donate</span>
              </button>
            </div>

            {/* Mobile & Small-Tablet Actions: Quick Donate + Hamburger */}
            <div className="md:hidden flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openDonateModal();
                }}
                className="whitespace-nowrap px-3.5 py-2 text-xs font-semibold rounded-full bg-[#0E3975] hover:bg-[#082652] text-white shadow-sm transition-all duration-300 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Donate</span>
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[#0E3975] hover:text-[#082652] p-2 rounded-xl bg-[#EAF2FC]/60 hover:bg-[#EAF2FC] focus:outline-none transition-colors"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Mega Dropdowns with Animation parameters */}
        <AnimatePresence>
          {hoveredMenu && MEGA_MENUS[hoveredMenu] && (
            <div className="absolute left-0 right-0 w-full top-full flex justify-center z-40 pointer-events-none mt-2 px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="w-full max-w-[1200px] bg-white border border-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.12)] rounded-[24px] pointer-events-auto overflow-y-auto max-h-[calc(100vh-6rem)] text-left"
              >
                <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 lg:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 text-left">
                  {MEGA_MENUS.departments.map((item: any) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        onClick={() => {
                          setHoveredMenu(null);
                          handleProgramItemClick(item);
                        }}
                        className="group relative bg-[#FAF9F6] hover:bg-white border border-neutral-100 hover:border-[#0E3975]/30 rounded-[20px] p-5 lg:p-6 transition-all duration-300 cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_35px_rgba(14,57,117,0.06)] flex flex-col justify-between min-h-[155px] lg:min-h-[170px]"
                      >
                        <div>
                          <div className="p-2.5 bg-[#EAF2FC] text-[#0E3975] group-hover:bg-[#0E3975] group-hover:text-white rounded-xl w-fit mb-3 lg:mb-4 transition-all duration-300">
                            <Icon className="w-4 h-4" />
                          </div>
                          <h4 className="text-sm font-semibold text-[#0E3975] group-hover:text-[#082652] transition-colors duration-300 font-sans">
                            {item.title}
                          </h4>
                          <p className="text-[11px] text-[#64748B] font-light mt-1.5 leading-relaxed font-sans">
                            {item.description}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-1 text-[10px] font-mono font-bold tracking-wider text-[#0E3975] opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:translate-y-1 lg:group-hover:translate-y-0 transition-all duration-300 mt-4 uppercase">
                          <span>Explore Ministry</span>
                          <ChevronRight className="w-3 h-3" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile & Small-Tablet Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 sm:left-auto sm:right-6 sm:w-[380px] top-20 z-40 md:hidden bg-white border border-neutral-200/80 rounded-3xl shadow-2xl overflow-y-auto max-h-[82vh] backdrop-blur-xl"
          >
            <div className="px-5 pt-5 pb-6 space-y-3 text-left">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.value || 
                  (item.value === 'departments' && ['education', 'economic-development', 'spiritual-growth', 'citizen-first'].includes(activePage));
                const hasMega = !!MEGA_MENUS[item.value];
                const isExpanded = expandedMobileItem === item.value;

                return (
                  <div key={item.value} className="space-y-1">
                    <button
                      onClick={() => {
                        if (hasMega) {
                          setExpandedMobileItem(isExpanded ? null : item.value);
                        } else {
                          handleNavClick(item.value);
                        }
                      }}
                      className={cn(
                        'flex items-center justify-between w-full px-4 py-3 text-base font-semibold rounded-xl transition-colors cursor-pointer',
                        isActive
                          ? 'text-[#0E3975] bg-[#EAF2FC]'
                          : 'text-[#0A2540] hover:bg-neutral-50'
                      )}
                    >
                      <span className="font-display">{item.label}</span>
                      {hasMega ? (
                        <ChevronDown className={cn('w-4 h-4 transition-transform duration-300 text-[#0E3975]', isExpanded && 'rotate-180')} />
                      ) : (
                        <ChevronRight className={cn('w-4 h-4 opacity-50 text-[#0A2540]', isActive && 'text-[#0E3975] opacity-100')} />
                      )}
                    </button>

                    {/* Submenu sections inside drawer mobile */}
                    {hasMega && isExpanded && (
                      <div className="pl-4 pr-2 pt-1 pb-2 grid gap-1 border-l-2 border-[#0E3975]/20 ml-4 my-1">
                        {item.value === 'departments' ? (
                          MEGA_MENUS.departments.map((subItem: any) => (
                            <button
                              key={subItem.title}
                              onClick={() => {
                                handleProgramItemClick(subItem);
                              }}
                              className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-sm text-[#334155] hover:text-[#0E3975] hover:bg-[#EAF2FC]/60 transition-colors text-left font-sans cursor-pointer font-medium"
                            >
                              <span className="h-2 w-2 rounded-full bg-[#0E3975] shrink-0" />
                              <span>{subItem.title}</span>
                            </button>
                          ))
                        ) : (
                          MEGA_MENUS[item.value].map((subItem: any) => (
                            <button
                              key={subItem.title}
                              onClick={() => handleNavClick(item.value, subItem.title)}
                              className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-sm text-[#334155] hover:text-[#0E3975] hover:bg-[#EAF2FC]/60 transition-colors text-left font-sans cursor-pointer"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#0E3975] shrink-0" />
                              <span>{subItem.title}</span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Mobile Drawer Donate & Partner CTAs */}
              <div className="pt-3 mt-2 border-t border-neutral-100 grid grid-cols-1 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openDonateModal();
                  }}
                  className="w-full py-3.5 px-4 rounded-xl text-center text-sm font-bold bg-[#0E3975] hover:bg-[#082652] text-white transition-all shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current shrink-0" />
                  <span>Donate Now</span>
                </button>
                <button
                  onClick={() => handleNavClick('partner')}
                  className={cn(
                    'w-full py-3.5 px-4 rounded-xl text-center text-sm font-bold transition-all cursor-pointer border',
                    activePage === 'partner'
                      ? 'bg-[#0E3975] text-white border-[#0E3975] ring-2 ring-[#0E3975]/30 shadow-sm'
                      : 'bg-[#EAF2FC] hover:bg-[#dce8f9] text-[#0E3975] border-[#0E3975]/20'
                  )}
                >
                  Partner With Us
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
