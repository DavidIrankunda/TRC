'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, HeartHandshake, AlertCircle, Sparkles } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [subjectOther, setSubjectOther] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  
  const formContainerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    if (formData.subject === 'Other' && !subjectOther.trim()) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/thereturncelebration@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject === 'Other' ? `Other: ${subjectOther}` : formData.subject,
          message: formData.message,
          _subject: `Contact Form Inquiry from ${formData.name} - TRC`
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
        setSubjectOther('');
        
        setTimeout(() => {
          formContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (status === 'error') setStatus('idle');
  };

  return (
    <section id="contact-form" className="py-24 bg-white relative scroll-mt-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0E3975] font-mono text-xs tracking-widest uppercase font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0E3975] tracking-tight mb-4">
            Connect With The Return Celebration
          </h2>
          <p className="text-[#64748B] font-light text-sm sm:text-base leading-relaxed">
            Have questions about our fellowship assemblies, student support, economic savings programs, or partnering with TRC? Reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contact coordinates (Left) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0E3975] text-white rounded-3xl p-8 sm:p-10 border border-[#0E3975]/20 shadow-xl relative overflow-hidden">
              <h3 className="text-2xl font-display font-bold text-white mb-8">
                Executive Offices
              </h3>

              <div className="space-y-6">
                
                {/* Mail */}
                <div className="flex gap-4">
                  <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-xl h-fit">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-mono text-[#EAF2FC]/80">Email Contacts</h4>
                    <div className="text-sm font-medium mt-1 flex flex-col gap-1 text-white">
                      <a href="mailto:info@thereturncelebration.org" className="hover:underline">info@thereturncelebration.org</a>
                      <a href="mailto:support@thereturncelebration.org" className="hover:underline">support@thereturncelebration.org</a>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-xl h-fit">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-mono text-[#EAF2FC]/80">Call Secretariat</h4>
                    <p className="text-sm font-medium mt-1 text-white">
                      <a href="tel:+17163440607" className="hover:underline">+1 (716) 344-0607</a>
                    </p>
                    <p className="text-xs text-[#EAF2FC]/70 mt-0.5">Mon - Fri • 9:00 AM - 5:00 PM EST</p>
                  </div>
                </div>

                {/* Pin */}
                <div className="flex gap-4">
                  <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-xl h-fit">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-mono text-[#EAF2FC]/80">Headquarters</h4>
                    <p className="text-sm font-medium mt-1 text-white">Kigali Office, Rwanda</p>
                    <p className="text-xs text-[#EAF2FC]/70 mt-0.5">International Ministry Operations</p>
                  </div>
                </div>

              </div>

              {/* Decorative note */}
              <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-3">
                <HeartHandshake className="text-[#EAF2FC] w-5 h-5 flex-shrink-0" />
                <p className="text-xs text-[#EAF2FC]/90 font-light leading-snug">
                  We welcome churches, sponsors, and partners to connect with us directly.
                </p>
              </div>

            </div>
          </div>

          {/* Interactive Input Form (Right) */}
          <div className="lg:col-span-7" ref={formContainerRef} id="contact-form-container">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-emerald-100 rounded-3xl p-8 sm:p-10 shadow-sm text-center space-y-6"
                >
                  <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full w-fit mx-auto border border-emerald-100 relative">
                    <CheckCircle2 className="w-12 h-12" />
                    <motion.div 
                      className="absolute -top-1 -right-1 bg-amber-400 rounded-full p-1 text-white shadow-sm"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </motion.div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="text-2xl font-display font-bold text-[#0E3975]">
                      Message Successfully Received
                    </h4>
                    <p className="text-[#475569] text-sm font-light leading-relaxed max-w-lg mx-auto">
                      Thank you for reaching out to The Return Celebration (TRC). A member of our team will review your message and respond promptly.
                    </p>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => setStatus('idle')}
                      className="bg-[#0E3975] hover:bg-[#082652] text-white font-bold px-8 py-3 rounded-full text-sm transition-all duration-300 cursor-pointer shadow-md"
                    >
                      Submit Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit} 
                  className="bg-[#FAF9F6] rounded-3xl p-8 sm:p-10 border border-neutral-200/80 shadow-sm space-y-6"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="text-xs tracking-wider font-mono font-bold text-[#0E3975] block mb-2 uppercase">
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="E.g., David Irankunda"
                        className="w-full bg-white border border-neutral-200 focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-all font-sans text-[#0E3975]"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-xs tracking-wider font-mono font-bold text-[#0E3975] block mb-2 uppercase">
                        Your Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="E.g., david@gmail.com"
                        className="w-full bg-white border border-neutral-200 focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-all font-sans text-[#0E3975]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="text-xs tracking-wider font-mono font-bold text-[#0E3975] block mb-2 uppercase">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-neutral-200 focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-all text-[#0E3975]"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Become a Partner">Partnering &amp; Sponsorship</option>
                      <option value="Fellowship Ministry">Fellowship Ministry</option>
                      <option value="Education Ministry">Education Ministry</option>
                      <option value="Economic Development Ministry">Economic Development Ministry</option>
                      <option value="Body as God's Temple Ministry">Body as God&apos;s Temple Ministry</option>
                      <option value="Other">Other (Please Specify)</option>
                    </select>
                  </div>

                  <AnimatePresence>
                    {formData.subject === 'Other' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-2">
                          <label htmlFor="subjectOther" className="text-xs tracking-wider font-mono font-bold text-[#0E3975] block mb-2 uppercase">
                            Please Specify Subject <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="subjectOther"
                            name="subjectOther"
                            type="text"
                            required={formData.subject === 'Other'}
                            value={subjectOther}
                            onChange={(e) => setSubjectOther(e.target.value)}
                            placeholder="Specify your inquiry..."
                            className="w-full bg-white border border-neutral-200 focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-all font-sans text-[#0E3975]"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <label htmlFor="message" className="text-xs tracking-wider font-mono font-bold text-[#0E3975] block mb-2 uppercase">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here..."
                      className="w-full bg-white border border-neutral-200 focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-all font-sans text-[#0E3975] resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-neutral-200">
                    <div className="min-h-[24px]">
                      <AnimatePresence>
                        {status === 'error' && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="inline-flex items-center gap-1.5 text-rose-600 text-xs font-medium"
                          >
                            <AlertCircle className="w-4 h-4 text-rose-500" />
                            <span>Please complete all required fields.</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="bg-[#0E3975] hover:bg-[#082652] disabled:bg-neutral-300 text-white font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm shadow-md transition-all cursor-pointer duration-300"
                    >
                      {status === 'submitting' ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-white" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>

                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
