'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, CheckCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MissionVision from '@/components/MissionVision';
import Footer from '@/components/Footer';

// Page components
import AboutPage from '@/components/AboutPage';
import ProgramsPage from '@/components/ProgramsPage';
import EducationPage from '@/components/EducationPage';
import EconomicDevelopmentPage from '@/components/EconomicDevelopmentPage';
import CitizenFirstPage from '@/components/CitizenFirstPage';
import SpiritualGrowthPage from '@/components/SpiritualGrowthPage';
import ImpactPage from '@/components/ImpactPage';
import ContactPage from '@/components/ContactPage';
import PartnerPage from '@/components/PartnerPage';

// Home Page Section Components
import HomePillarsSection from '@/components/HomePillarsSection';
import HomeFinalCTA from '@/components/HomeFinalCTA';
import HomeGallery from '@/components/HomeGallery';
import WhatsAppButton from '@/components/WhatsAppButton';

const DEPARTMENT_PROGRAMS_MAP: Record<string, string[]> = {
  'Education Development Ministry': [
    'Student Tuition Sponsorship',
    'Classroom Supply & Textbooks',
    'Digital Literacy & Computer Labs',
    'Character & Moral Mentorship'
  ],
  'Spiritual Development Ministry': [
    'TRC Fellowship Assemblies',
    'Discipleship & Character Training',
    'Weekly Bible Study Groups',
    'Leadership Mentorship',
    'Youth Character & Purity',
    'Next-Gen Bible Learning'
  ],
  'Economic Empowerment Ministry': [
    'Community Savings Circles',
    'Seed Micro-Grants',
    'Vocational & Trade Training',
    'Family Business Mentorship'
  ],
  'Health & Physical Development Ministry': [
    'Single Mother & Family Support',
    'Home & Shelter Care',
    'Child Health & Nutrition',
    'Eldercare Relief',
    'Strong Family Strong Nation',
    'TRC Youth Athletics'
  ]
};

export default function Home() {
  const [activePage, setActivePage] = useState('home');
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [pledgeData, setPledgeData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    country: '',
    department: 'Education Development Ministry',
    program: 'Student Tuition Sponsorship',
    message: ''
  });
  const [pledgeStatus, setPledgeStatus] = useState<'idle' | 'pledging' | 'success'>('idle');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && ['home', 'about', 'departments', 'programs', 'education', 'economic-development', 'citizen-first', 'spiritual-growth', 'gallery', 'impact', 'contact', 'partner'].includes(hash)) {
      const pageToSet = (hash === 'departments' || hash === 'programs') ? 'spiritual-growth' : hash;
      const timer = setTimeout(() => {
        setActivePage(pageToSet);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ['home', 'about', 'departments', 'programs', 'education', 'economic-development', 'citizen-first', 'spiritual-growth', 'gallery', 'impact', 'contact', 'partner'].includes(hash)) {
        const pageToSet = (hash === 'departments' || hash === 'programs') ? 'spiritual-growth' : hash;
        setActivePage(pageToSet);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activePage]);

  useEffect(() => {
    if (activePage === 'departments' || activePage === 'programs') {
      const timer = setTimeout(() => {
        setActivePage('spiritual-growth');
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [activePage]);

  const changePage = (page: string) => {
    setActivePage(page);
    window.history.pushState(null, '', '#' + page);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handlePledgeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pledgeData.name || !pledgeData.email || !pledgeData.department || !pledgeData.program) return;

    setPledgeStatus('pledging');

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@trcmin.org.rw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: pledgeData.name,
          organization: pledgeData.organization,
          email: pledgeData.email,
          phone: pledgeData.phone,
          country: pledgeData.country,
          department: pledgeData.department,
          program: pledgeData.program,
          message: pledgeData.message,
          _subject: `New Partner Form Submission from ${pledgeData.name} - TRC`
        })
      });

      if (response.ok) {
        setPledgeStatus('success');
        setPledgeData({
          name: '',
          organization: '',
          email: '',
          phone: '',
          country: '',
          department: 'Education Development Ministry',
          program: 'Student Tuition Sponsorship',
          message: ''
        });
      } else {
        setPledgeStatus('idle');
      }
    } catch (err) {
      console.error(err);
      setPledgeStatus('idle');
    }
  };

  return (
    <>
      <Navbar 
        activePage={activePage} 
        setActivePage={changePage} 
        onPartnerClick={() => setIsPartnerModalOpen(true)}
      />

      <main className="min-h-screen bg-[#FAF9F6] overflow-x-hidden">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Hero 
                onExploreClick={() => changePage('about')} 
                onPartnerClick={() => setIsPartnerModalOpen(true)}
              />
              
              <MissionVision />

              <HomePillarsSection 
                onMinistryClick={changePage}
              />

              <HomeFinalCTA 
                onPartnerClick={() => setIsPartnerModalOpen(true)}
                onExploreClick={() => changePage('about')}
              />
            </motion.div>
          )}

          {activePage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <AboutPage onMinistryClick={changePage} />
            </motion.div>
          )}

          {activePage === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="pt-20"
            >
              <HomeGallery />
            </motion.div>
          )}

          {activePage === 'education' && (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <EducationPage />
            </motion.div>
          )}

          {activePage === 'economic-development' && (
            <motion.div
              key="economic-development"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <EconomicDevelopmentPage />
            </motion.div>
          )}

          {activePage === 'citizen-first' && (
            <motion.div
              key="citizen-first"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <CitizenFirstPage />
            </motion.div>
          )}

          {activePage === 'spiritual-growth' && (
            <motion.div
              key="spiritual-growth"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <SpiritualGrowthPage />
            </motion.div>
          )}

          {activePage === 'impact' && (
            <motion.div
              key="impact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <ImpactPage />
            </motion.div>
          )}

          {activePage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <ContactPage />
            </motion.div>
          )}

          {activePage === 'partner' && (
            <motion.div
              key="partner"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <PartnerPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer 
        onLinkClick={changePage}
        onPartnerClick={() => setIsPartnerModalOpen(true)}
      />

      <AnimatePresence>
        {isPartnerModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPartnerModalOpen(false)}
              className="absolute inset-0 bg-neutral-950 cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, type: 'spring', damping: 25 }}
              className="relative bg-white text-secondary rounded-[32px] p-6 sm:p-10 border border-neutral-200 shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto overflow-x-hidden z-10 text-left"
            >
              <button
                onClick={() => setIsPartnerModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-secondary transition-colors cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="p-3 bg-[#EAF2FC] rounded-full w-fit mx-auto text-[#0E3975] mb-3 border border-[#0E3975]/15">
                  <Heart className="w-5 h-5 fill-[#0E3975]" />
                </div>
                <h3 className="text-xl font-display font-bold text-[#0E3975]">The Return Celebration Partner Form</h3>
                <p className="text-[#64748B] text-xs mt-1 font-light leading-relaxed">
                  Join us as a partner to support spiritual discipleship, student education, family economic programs, and community health.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {pledgeStatus === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-6 space-y-4"
                  >
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full w-fit mx-auto border border-emerald-100">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h4 className="text-lg font-display font-bold text-[#0E3975]">Submission Received</h4>
                    <p className="text-xs text-[#64748B] font-light leading-relaxed max-w-sm mx-auto">
                      Thank you for contacting The Return Celebration. We have received your partner inquiry and will get in touch soon.
                    </p>
                    <button
                      onClick={() => {
                        setPledgeStatus('idle');
                        setIsPartnerModalOpen(false);
                      }}
                      className="bg-[#0E3975] text-white hover:bg-[#082652] font-bold px-8 py-2.5 rounded-full text-xs cursor-pointer shadow-md mt-4 transition-all duration-300"
                    >
                      Close Window
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handlePledgeSubmit}
                    className="space-y-4 text-left"
                  >
                    <div>
                      <label className="text-[10px] uppercase font-mono font-bold text-[#0E3975] block mb-1">Your Full Name <span className="text-rose-500">*</span></label>
                      <input
                        type="text"
                        required
                        value={pledgeData.name}
                        onChange={(e) => setPledgeData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="E.g., David Irankunda"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0E3975] px-3 py-2.5 rounded-xl text-xs focus:outline-none text-[#0E3975]"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono font-bold text-[#0E3975] block mb-1">Organization / Church (Optional)</label>
                      <input
                        type="text"
                        value={pledgeData.organization}
                        onChange={(e) => setPledgeData(prev => ({ ...prev, organization: e.target.value }))}
                        placeholder="E.g., Grace Fellowship"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0E3975] px-3 py-2.5 rounded-xl text-xs focus:outline-none text-[#0E3975]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-mono font-bold text-[#0E3975] block mb-1">Your Email <span className="text-rose-500">*</span></label>
                        <input
                          type="email"
                          required
                          value={pledgeData.email}
                          onChange={(e) => setPledgeData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="E.g., david@gmail.com"
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0E3975] px-3 py-2.5 rounded-xl text-xs focus:outline-none text-[#0E3975]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono font-bold text-[#0E3975] block mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={pledgeData.phone}
                          onChange={(e) => setPledgeData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="E.g., +1 (716) 344-0607"
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0E3975] px-3 py-2.5 rounded-xl text-xs focus:outline-none text-[#0E3975]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-mono font-bold text-[#0E3975] block mb-1">Your Country</label>
                        <input
                          type="text"
                          value={pledgeData.country}
                          onChange={(e) => setPledgeData(prev => ({ ...prev, country: e.target.value }))}
                          placeholder="E.g., United States"
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0E3975] px-3 py-2.5 rounded-xl text-xs focus:outline-none text-[#0E3975]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono font-bold text-[#0E3975] block mb-1">Ministry <span className="text-rose-500">*</span></label>
                        <select
                          required
                          value={pledgeData.department}
                          onChange={(e) => {
                            const dept = e.target.value;
                            setPledgeData(prev => ({ 
                              ...prev, 
                              department: dept,
                              program: DEPARTMENT_PROGRAMS_MAP[dept]?.[0] || ''
                            }));
                          }}
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0E3975] px-2.5 py-2.5 rounded-xl text-xs focus:outline-none text-[#0E3975]"
                        >
                          <option value="Education Development Ministry">Education Development Ministry</option>
                          <option value="Spiritual Development Ministry">Spiritual Development Ministry</option>
                          <option value="Economic Empowerment Ministry">Economic Empowerment Ministry</option>
                          <option value="Health & Physical Development Ministry">Health &amp; Physical Development Ministry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono font-bold text-[#0E3975] block mb-1">Programs <span className="text-rose-500">*</span></label>
                      <select
                        required
                        value={pledgeData.program}
                        onChange={(e) => setPledgeData(prev => ({ ...prev, program: e.target.value }))}
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0E3975] px-2.5 py-2.5 rounded-xl text-xs focus:outline-none text-[#0E3975]"
                      >
                        {DEPARTMENT_PROGRAMS_MAP[pledgeData.department]?.map((prog) => (
                          <option key={prog} value={prog}>{prog}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono font-bold text-[#0E3975] block mb-1">Message</label>
                      <textarea
                        rows={3}
                        value={pledgeData.message}
                        onChange={(e) => setPledgeData(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Tell us about your interest or vision..."
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0E3975] px-3 py-2.5 rounded-xl text-xs focus:outline-none text-[#0E3975] resize-none"
                      />
                    </div>

                    <div className="pt-1 flex justify-between items-center text-xs">
                      <span className="text-[10px] text-[#64748B]">Prefer direct chat?</span>
                      <a
                        href="https://wa.me/17163440607?text=Hello%20The%20Return%20Celebration%20(TRC)%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20programs%20and%20initiatives."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#25D366] hover:underline font-bold"
                      >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.528 1.971 14.076 1.945 11.45 1.945c-5.437 0-9.862 4.371-9.866 9.8.002 2.052.541 4.053 1.564 5.823l-.1.168-1.02 3.73 3.825-.992.174.102z" />
                        </svg>
                        <span>WhatsApp Us</span>
                      </a>
                    </div>

                    <button
                      type="submit"
                      disabled={pledgeStatus === 'pledging'}
                      className="w-full bg-[#0E3975] hover:bg-[#082652] disabled:bg-neutral-300 font-bold text-white px-6 py-3.5 rounded-full flex items-center justify-center gap-2 text-xs shadow-md transition-all mt-2 cursor-pointer duration-300"
                    >
                      {pledgeStatus === 'pledging' ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <Heart className="w-3.5 h-3.5 fill-white" />
                          <span>Submit Partner Form</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <WhatsAppButton />
    </>
  );
}
