'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, ExternalLink, Copy, Check } from 'lucide-react';
import { DONATE_URL } from '@/lib/constants';

interface DonateContextValue {
  openDonateModal: () => void;
  closeDonateModal: () => void;
}

const DonateContext = createContext<DonateContextValue>({
  openDonateModal: () => {},
  closeDonateModal: () => {},
});

export function useDonateModal() {
  return useContext(DonateContext);
}

const MISSIONARY_NAME = 'Bonaventure BYUKUSENGE';

const DONATE_STEPS = [
  {
    number: 1,
    content: (
      <span>
        Click the <strong className="text-[#0E3975] font-semibold">Donate</strong> button below.
      </span>
    ),
  },
  {
    number: 2,
    content: <span>Create your account.</span>,
  },
  {
    number: 3,
    isMissionaryStep: true,
  },
  {
    number: 4,
    content: <span>Select the missionary profile and follow the instructions to make your donation.</span>,
  },
];

export function DonateProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const openDonateModal = () => {
    setCopied(false);
    setIsOpen(true);
  };

  const closeDonateModal = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleCopyName = async () => {
    try {
      await navigator.clipboard.writeText(MISSIONARY_NAME);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <DonateContext.Provider value={{ openDonateModal, closeDonateModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0E3975]/55 backdrop-blur-sm">
            <div
              className="fixed inset-0"
              onClick={closeDonateModal}
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="donate-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-lg bg-white rounded-[28px] shadow-2xl border border-[#0E3975]/15 overflow-hidden max-h-[92vh] flex flex-col"
            >
              {/* Header */}
              <div className="bg-[#0E3975] text-white px-6 sm:px-8 pt-6 pb-6 relative shrink-0">
                <button
                  type="button"
                  onClick={closeDonateModal}
                  aria-label="Close donation guide"
                  className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-3">
                  <Heart className="w-3.5 h-3.5 fill-white shrink-0" />
                  <span>Giving Guide</span>
                </div>

                <h2
                  id="donate-modal-title"
                  className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-white pr-8"
                >
                  Support Our Mission
                </h2>
                <p className="text-xs sm:text-sm text-[#EAF2FC]/90 font-light leading-relaxed mt-2">
                  Your generosity helps us continue transforming lives and building communities through the Gospel of Jesus Christ.
                </p>
              </div>

              {/* Body */}
              <div className="px-6 sm:px-8 py-6 space-y-5 overflow-y-auto text-left">
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0E3975]">
                    To donate:
                  </h3>

                  <ol className="space-y-2.5">
                    {DONATE_STEPS.map((step) => (
                      <li
                        key={step.number}
                        className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FAF9F6] border border-neutral-200/80"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#0E3975] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {step.number}
                        </span>

                        {step.isMissionaryStep ? (
                          <div className="flex-1 space-y-2 text-xs sm:text-sm text-[#334155] leading-relaxed">
                            <p>Search for missionary name:</p>
                            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#EAF2FC] border border-[#0E3975]/20 rounded-xl px-3 py-2">
                              <span className="font-mono font-bold text-[#0E3975] text-xs sm:text-sm tracking-wide">
                                {MISSIONARY_NAME}
                              </span>
                              <button
                                type="button"
                                onClick={handleCopyName}
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white hover:bg-[#0E3975] text-[#0E3975] hover:text-white border border-[#0E3975]/20 transition-colors cursor-pointer shrink-0"
                              >
                                {copied ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy Name</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="text-xs sm:text-sm text-[#334155] leading-relaxed pt-0.5">
                            {step.content}
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Thank you note */}
                <div className="bg-[#EAF2FC]/70 border border-[#0E3975]/15 rounded-2xl px-4 py-3 text-center">
                  <p className="text-xs sm:text-sm font-semibold text-[#0E3975]">
                    Thank you for partnering with us to make a difference!
                  </p>
                </div>

                {/* Donate Action */}
                <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                  <a
                    href={DONATE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeDonateModal}
                    className="w-full bg-[#0E3975] hover:bg-[#082652] text-white font-bold py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2 text-sm shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <Heart className="w-4 h-4 fill-white shrink-0" />
                    <span>Donate</span>
                    <ExternalLink className="w-4 h-4 opacity-85 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={closeDonateModal}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#0E3975] bg-neutral-100 hover:bg-[#EAF2FC] transition-colors cursor-pointer shrink-0"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DonateContext.Provider>
  );
}
