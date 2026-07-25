'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Heart, ChevronRight, Compass, Shield, Users, Trophy, BookOpen, Star, Mail, Zap, Landmark, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onPartnerClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', value: 'home' },
  { label: 'About', value: 'about' },
  { label: 'Departments', value: 'departments' },
  { label: 'Partner', value: 'partner' },
  { label: 'Contact', value: 'contact' },
];

const MEGA_MENUS: Record<string, any> = {
  about: [
    { title: "Core Purpose", subtitle: "Returning people to God's agenda", icon: Compass },
    { title: "Mission & Vision", subtitle: "Restoring fellowship & transforming lives", icon: Star },
    { title: "Our Foundation", subtitle: "Anchored on Luke 15:24", icon: Landmark },
    { title: "Global Impact", subtitle: "Building strong families and communities", icon: BookOpen }
  ],
  departments: [
    {
      title: "Fellowship",
      description: "Restore people into fellowship with God.",
      link: "spiritual-growth",
      icon: Compass
    },
    {
      title: "Education",
      description: "Equipping minds with knowledge and godly wisdom.",
      link: "education",
      icon: BookOpen
    },
    {
      title: "Economic Development",
      description: "Creating financially responsible communities.",
      link: "economic-development",
      icon: Landmark
    },
    {
      title: "Body as God's Temple",
      description: "Healthy living, compassion and dignity.",
      link: "citizen-first",
      icon: Shield
    }
  ]
};

export default function Navbar({ activePage, setActivePage, onPartnerClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollTarget, setScrollTarget] = useState<{ id: string; block: ScrollIntoViewOptions['block'] } | null>(null);

  // Monitor Scroll Progress & Sticky Layout Navbar
  useEffect(() => {
    const handleScroll = () => {
      // Sticky layout state
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll Progress bar percentage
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

  const handleItemClick = (categoryTitle: string, itemTitle: string) => {
    if (categoryTitle.toLowerCase().includes('education')) {
      handleNavClick('education', itemTitle);
    } else if (categoryTitle.toLowerCase().includes('impact') || categoryTitle.toLowerCase().includes('community')) {
      handleNavClick('impact', itemTitle);
    } else {
      handleNavClick('programs', itemTitle);
    }
  };

  const handleProgramItemClick = (item: any) => {
    if (item.link === 'education') {
      handleNavClick('education');
    } else if (item.link === 'economic-development') {
      handleNavClick('economic-development');
    } else if (item.link === 'spiritual-growth') {
      handleNavClick('spiritual-growth');
    } else if (item.link === 'citizen-first') {
      handleNavClick('citizen-first');
    }
  };

  const handleNavClick = (page: string, subItem?: string) => {
    setHoveredMenu(null);
    setIsMobileMenuOpen(false);

    if (page === 'partner') {
      onPartnerClick();
      return;
    }

    if (page === 'programs') {
      // Prevent navigating to the general programs page on parent click
      return;
    }

    if (page === 'gallery') {
      setActivePage('gallery');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'about') {
      setActivePage('about');
      if (subItem) {
        const formattedId = subItem.toLowerCase().replace(/[^a-z0-9]/g, '-');
        setScrollTarget({ id: formattedId, block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    setActivePage(page);

    // Scroll to specific content if subItem clicked
    if (subItem) {
      const formattedId = subItem.toLowerCase().replace(/[^a-z0-9]/g, '-');
      setScrollTarget({ id: formattedId, block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Premium Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[4px] bg-primary z-[60] transition-all duration-100 ease-out shadow-lg shadow-primary/50"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Primary Header Glassmorphic Wrapper */}
      <header
        onMouseLeave={() => setHoveredMenu(null)}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out w-full border-b px-6 sm:px-12 py-3',
          'bg-[rgba(255,255,255,0.95)] backdrop-blur-md border-[rgba(0,0,0,0.06)] shadow-[0_4px_30px_rgba(0,0,0,0.08)]'
        )}
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex items-center justify-between h-14">
            {/* Logo and signature typography */}
            <div 
              className="flex items-center cursor-pointer group"
              onClick={() => handleNavClick('home')}
            >
              <div className="relative w-[48px] h-[48px] md:w-[56px] md:h-[56px] mr-3 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="https://res.cloudinary.com/dodxlcehh/image/upload/v1784979823/TRC_hbytj4.png"
                  alt="The Return Celebration (TRC) Logo"
                  fill
                  sizes="(max-width: 768px) 48px, 56px"
                  priority
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col font-display">
                <span className="text-xl font-bold tracking-wide text-[#0E3975] group-hover:text-[#082652] transition-colors">
                  TRC
                </span>
                <span className="text-[10px] tracking-widest font-mono text-[#0E3975] -mt-1 uppercase font-bold">
                  The Return Celebration
                </span>
              </div>
            </div>

            {/* Desktop Navigation Menu Links */}
            <nav className="hidden md:flex items-center space-x-1 h-full">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.value || 
                  (item.value === 'departments' && ['education', 'economic-development', 'spiritual-growth', 'citizen-first'].includes(activePage));
                const hasMega = !!MEGA_MENUS[item.value];
                
                return (
                  <div
                    key={item.value}
                    className="relative py-2"
                    onMouseEnter={() => hasMega ? setHoveredMenu(item.value) : setHoveredMenu(null)}
                  >
                    <button
                      onClick={() => handleNavClick(item.value)}
                      className={cn(
                        'relative px-4 py-2 text-sm font-semibold tracking-wide transition-all rounded-full cursor-pointer flex items-center gap-1 border duration-300',
                        isActive 
                          ? 'text-[#0E3975] bg-[#EAF2FC] border-[#0E3975]/30 shadow-sm shadow-[#0E3975]/10' 
                          : 'text-[#1E293B] hover:text-[#0E3975] hover:bg-[#EAF2FC]/50 border-transparent'
                      )}
                    >
                      <span>{item.label}</span>
                    </button>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBubble"
                        className="absolute bottom-[-4px] left-4 right-4 h-[3px] rounded-full bg-[#0E3975] z-10 shadow-sm shadow-[#0E3975]/50"
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      />
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Action Covenants Button */}
            <div className="hidden md:flex items-center">
              <button
                onClick={onPartnerClick}
                className="bg-[#0E3975] hover:bg-[#082652] text-white font-semibold px-6 py-2.5 rounded-full inline-flex items-center gap-2 text-sm shadow-[0_4px_14px_rgba(14,57,117,0.25)] transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white shrink-0" />
                <span>Partner With Us</span>
              </button>
            </div>

            {/* Mobile hamburger menu trigger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[#0A2540] hover:text-[#4A90E2] p-2 rounded-lg hover:bg-neutral-100 focus:outline-none"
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
            <div className="absolute left-0 right-0 w-full top-full flex justify-center z-40 pointer-events-none mt-2 px-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="w-full max-w-[1200px] bg-white border border-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.12)] rounded-[24px] pointer-events-auto overflow-hidden text-left"
                onMouseEnter={() => setHoveredMenu(hoveredMenu)}
                onMouseLeave={() => setHoveredMenu(null)}
              >
                {hoveredMenu === 'about' ? (
                  <div className="max-w-7xl mx-auto px-10 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                    {MEGA_MENUS.about.map((item: any) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          onClick={() => {
                            setHoveredMenu(null);
                            handleNavClick('about', item.title);
                          }}
                          className="group relative bg-[#FAF9F6] hover:bg-white border border-neutral-100 hover:border-[#0E3975]/30 rounded-[20px] p-6 transition-all duration-300 cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_35px_rgba(14,57,117,0.06)] flex flex-col justify-between min-h-[140px]"
                        >
                          <div>
                            <div className="p-2.5 bg-[#EAF2FC] text-[#0E3975] group-hover:bg-[#0E3975] group-hover:text-white rounded-xl w-fit mb-4 transition-all duration-300">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h4 className="text-sm font-semibold text-[#0E3975] group-hover:text-[#082652] transition-colors duration-300 font-sans">
                              {item.title}
                            </h4>
                            <p className="text-[11px] text-[#64748B] font-light mt-1.5 leading-relaxed font-sans">
                              {item.subtitle}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 text-[10px] font-mono font-bold tracking-wider text-[#0E3975] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 mt-4 uppercase">
                            <span>Explore</span>
                            <ChevronRight className="w-3 h-3" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="max-w-7xl mx-auto px-10 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                    {MEGA_MENUS.departments.map((item: any) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          onClick={() => {
                            setHoveredMenu(null);
                            handleProgramItemClick(item);
                          }}
                          className="group relative bg-[#FAF9F6] hover:bg-white border border-neutral-100 hover:border-[#0E3975]/30 rounded-[20px] p-6 transition-all duration-300 cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_35px_rgba(14,57,117,0.06)] flex flex-col justify-between min-h-[170px]"
                        >
                          <div>
                            <div className="p-2.5 bg-[#EAF2FC] text-[#0E3975] group-hover:bg-[#0E3975] group-hover:text-white rounded-xl w-fit mb-4 transition-all duration-300">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h4 className="text-sm font-semibold text-[#0E3975] group-hover:text-[#082652] transition-colors duration-300 font-sans">
                              {item.title}
                            </h4>
                            <p className="text-[11px] text-[#64748B] font-light mt-1.5 leading-relaxed font-sans">
                              {item.description}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-1 text-[10px] font-mono font-bold tracking-wider text-[#0E3975] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 mt-4 uppercase">
                            <span>Explore Department</span>
                            <ChevronRight className="w-3 h-3" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-24 z-40 md:hidden bg-white border border-neutral-200/60 rounded-3xl shadow-2xl overflow-y-auto max-h-[80vh] backdrop-blur-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-4 text-left">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.value || 
                  (item.value === 'programs' && ['education', 'economic-development', 'spiritual-growth', 'citizen-first'].includes(activePage));
                return (
                  <div key={item.value} className="space-y-1">
                    <button
                      onClick={() => handleNavClick(item.value)}
                      className={cn(
                        'flex items-center justify-between w-full px-4 py-2.5 text-base font-semibold rounded-lg transition-colors cursor-pointer',
                        isActive
                          ? 'text-[#4A90E2] bg-[#4A90E2]/10'
                          : 'text-[#0A2540]'
                      )}
                    >
                      <span className="font-display">{item.label}</span>
                      <ChevronRight className={cn('w-4 h-4 opacity-50 text-[#0A2540]', isActive && 'text-[#4A90E2] opacity-100')} />
                    </button>

                    {/* Submenu sections inside drawer mobile */}
                    {MEGA_MENUS[item.value] && (
                      <div className="pl-6 pt-1 pb-2 grid gap-1 border-l border-neutral-100 ml-4">
                        {item.value === 'programs' ? (
                          MEGA_MENUS.programs.map((subItem: any) => (
                            <button
                              key={subItem.title}
                              onClick={() => {
                                setIsMobileMenuOpen(false);
                                handleProgramItemClick(subItem);
                              }}
                              className="flex items-center gap-2 py-1.5 text-xs text-[#64748B] hover:text-[#4A90E2] transition-colors text-left font-sans cursor-pointer"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#4A90E2] shrink-0" />
                              <span className="font-medium text-[#0A2540]">{subItem.title}</span>
                            </button>
                          ))
                        ) : MEGA_MENUS[item.value].isCategorized ? (
                          MEGA_MENUS[item.value].categories.flatMap((cat: any) => 
                            cat.items.map((subItem: any) => ({ ...subItem, catTitle: cat.title }))
                          ).map((subItem: any) => (
                            <button
                              key={subItem.title}
                              onClick={() => handleItemClick(subItem.catTitle, subItem.title)}
                              className="flex items-center gap-2 py-1.5 text-xs text-[#64748B] hover:text-[#4A90E2] transition-colors text-left font-sans cursor-pointer"
                            >
                              <span className="h-1 w-1 rounded-full bg-[#4A90E2] shrink-0" />
                              <span>{subItem.title}</span>
                            </button>
                          ))
                        ) : (
                          MEGA_MENUS[item.value].map((subItem: any) => (
                            <button
                              key={subItem.title}
                              onClick={() => handleNavClick(item.value, subItem.title)}
                              className="flex items-center gap-2 py-1.5 text-xs text-[#64748B] hover:text-[#4A90E2] transition-colors text-left font-sans cursor-pointer"
                            >
                              <span className="h-1 w-1 rounded-full bg-[#4A90E2] shrink-0" />
                              <span>{subItem.title}</span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="pt-4 border-t border-neutral-100">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onPartnerClick();
                  }}
                  className="w-full bg-[#4A90E2] hover:bg-[#357ABD] text-white font-semibold px-4 py-3 rounded-lg flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer font-sans"
                >
                  <Heart className="w-4 h-4 fill-white shrink-0" />
                  <span>Partner With Us</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
