'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, MapPin, CheckCircle, Send, 
  ChevronDown, Heart, Briefcase, AlertCircle, Quote, Phone, Users
} from 'lucide-react';
import { cn } from '@/lib/utils';

const FAQS = [
  {
    q: 'How does The Return Celebration (TRC) ensure administrative integrity?',
    a: 'TRC operates under strict checks-and-balances corporate accountability. All operations are overseen by our General Assembly and Executive Leadership Council, with complete transparency provided to partners.'
  },
  {
    q: 'What are the primary focus areas of TRC?',
    a: 'TRC serves through four dedicated departments: 1) Fellowship Department, 2) Education Department, 3) Economic Development Department, and 4) Body as God\'s Temple Department (Health & Community Wellbeing).'
  },
  {
    q: 'How can our church or organization partner with TRC?',
    a: 'We welcome church and organizational alliances. Partners can collaborate on discipleship initiatives, educational support, community health outreach, and family economic programs.'
  },
  {
    q: 'How can I support a specific department?',
    a: 'When making a pledge or contribution, you can designate your support for any of our four core departments or general ministry operations.'
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [subjectOther, setSubjectOther] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  const formSectionRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setSubmitStatus('error');
      return;
    }
    if (formData.subject === 'Other' && !subjectOther.trim()) {
      setSubmitStatus('error');
      return;
    }

    setSubmitStatus('submitting');

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@thereturncelebration.org", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone || 'N/A',
          subject: formData.subject === 'Other' ? `Other: ${subjectOther}` : formData.subject,
          message: formData.message,
          _subject: `New TRC Website Contact Form Submission from ${formData.name}`
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
        setSubjectOther('');

        setTimeout(() => {
          formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus('error');
    }
  };

  const toggleFaq = (idx: number) => {
    setActiveFaqIndex(activeFaqIndex === idx ? null : idx);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-20 text-[#1E293B]">
      
      {/* Contact Hero */}
      <div className="relative bg-[#0E3975] text-white pt-32 pb-20 text-center overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 relative z-10 space-y-4">
          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest block font-bold bg-white/10 px-4 py-1 rounded-full w-fit mx-auto border border-white/15">
            Connect With TRC
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight">
            Contact The Return Celebration
          </h1>
          <p className="text-sm font-light text-[#EAF2FC]/90 max-w-2xl mx-auto mt-4 leading-relaxed font-sans">
            We would love to connect with you and hear how we can serve together.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Sections Highlights */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-neutral-200/80 shadow-sm space-y-4 text-left">
            <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-2xl w-fit border border-[#0E3975]/15">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-display font-bold text-[#0E3975]">Get In Touch</h3>
            <p className="text-xs sm:text-sm text-[#475569] font-light leading-relaxed font-sans">
              Whether you want to learn more, partner with us, support our mission or request information, our team is ready to connect.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-neutral-200/80 shadow-sm space-y-4 text-left">
            <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-2xl w-fit border border-[#0E3975]/15">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-display font-bold text-[#0E3975]">Prayer &amp; Ministry Connection</h3>
            <p className="text-xs sm:text-sm text-[#475569] font-light leading-relaxed font-sans">
              We believe in the power of prayer and community. Reach out and connect with our ministry family.
            </p>
          </div>
        </section>

        {/* Contact Information & Form Grid */}
        <section className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Contact Details */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Headquarters Card */}
            <div className="bg-white rounded-3xl p-8 border border-neutral-200/80 shadow-sm space-y-6">
              <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
                Headquarters
              </span>
              <h3 className="text-xl font-display font-bold text-[#0E3975]">The Return Celebration</h3>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-[#EAF2FC] rounded-xl text-[#0E3975] flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#0E3975]" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-[#64748B] font-mono font-bold">Location</h4>
                    <p className="text-[#1E293B] text-sm font-medium mt-1">
                      The Return Celebration Ministry International Headquarters
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-[#EAF2FC] rounded-xl text-[#0E3975] flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#0E3975]" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-[#64748B] font-mono font-bold">Official Email</h4>
                    <p className="text-[#1E293B] text-sm font-medium mt-1">
                      <a href="mailto:info@thereturncelebration.org" className="hover:text-[#0E3975] hover:underline">
                        info@thereturncelebration.org
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scriptural Promise */}
            <div className="bg-[#EAF2FC] border border-[#0E3975]/20 rounded-3xl p-8 space-y-3 text-[#0E3975]">
              <div className="flex items-center gap-2">
                <Quote className="w-5 h-5 text-[#0E3975]" />
                <span className="font-mono text-xs uppercase tracking-widest font-bold">Luke 15:24</span>
              </div>
              <p className="text-sm font-medium italic leading-relaxed">
                &ldquo;For this son of mine was dead and is alive again; he was lost and is found.&rdquo;
              </p>
            </div>

            {/* Partnership Card */}
            <div className="bg-[#0E3975] text-white rounded-3xl p-8 border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#EAF2FC]" />
                <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest font-bold block">
                  Church &amp; Ministry Partnerships
                </span>
              </div>
              <h3 className="text-lg font-display font-bold text-white">Partnering With TRC</h3>
              <p className="text-[#EAF2FC]/90 text-xs sm:text-sm leading-relaxed font-light">
                We welcome churches, organizations, and individuals into strategic partnership to expand discipleship, education, economic empowerment, and health programs.
              </p>
            </div>

          </div>

          {/* Right Panel: Form */}
          <div className="lg:col-span-7" ref={formSectionRef} id="direct-inquiry-container">
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-emerald-100 rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-6"
                >
                  <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full w-fit mx-auto border border-emerald-100 relative">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="text-2xl font-display font-bold text-[#0E3975]">
                      Message Sent
                    </h4>
                    <p className="text-[#475569] text-sm font-light leading-relaxed max-w-lg mx-auto">
                      Thank you for contacting The Return Celebration. Your message has been received and our team will respond soon.
                    </p>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => setSubmitStatus('idle')}
                      className="bg-[#0E3975] hover:bg-[#082652] text-white font-bold px-8 py-3 rounded-full text-sm transition-all duration-300 cursor-pointer shadow-md"
                    >
                      Send Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="input-form"
                  className="bg-white rounded-3xl p-8 sm:p-10 border border-neutral-200/80 shadow-sm space-y-6 text-left"
                >
                  <div className="space-y-2">
                    <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3 py-1 rounded-full w-fit border border-[#0E3975]/15">
                      Direct Message
                    </span>
                    <h3 className="text-2xl font-display font-bold text-[#0E3975]">Send Message</h3>
                    <p className="text-[#64748B] text-xs sm:text-sm font-light font-sans leading-relaxed">
                      Fill out the form below. Our team is ready to connect with you.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B] transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                          Email Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your.email@example.com"
                          className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B] transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                          Phone Number (Optional)
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Your phone number"
                          className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B] transition-all"
                        />
                      </div>

                      <div>
                        <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                          Subject <span className="text-rose-500">*</span>
                        </label>
                        <select
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-xs sm:text-sm focus:outline-none text-[#1E293B] transition-all font-sans"
                        >
                          <option value="General Inquiry">General Inquiry</option>
                          <option value="Fellowship Department">Fellowship Department</option>
                          <option value="Education Department">Education Department</option>
                          <option value="Economic Development Department">Economic Development Department</option>
                          <option value="Body As God's Temple Department">Body As God&apos;s Temple Department</option>
                          <option value="Partnership & Sponsorship">Partnership &amp; Sponsorship</option>
                          <option value="Prayer Request">Prayer Request</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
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
                          <div>
                            <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                              Please Specify Subject <span className="text-rose-500">*</span>
                            </label>
                            <input
                              type="text"
                              required={formData.subject === 'Other'}
                              value={subjectOther}
                              onChange={(e) => setSubjectOther(e.target.value)}
                              placeholder="Specify subject..."
                              className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B] transition-all"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div>
                      <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                        Message <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Write your message here..."
                        className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B] transition-all resize-none font-sans"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
                      <div className="min-h-[24px]">
                        <AnimatePresence>
                          {submitStatus === 'error' && (
                            <motion.div
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="inline-flex items-center gap-1.5 text-rose-600 text-xs font-semibold"
                            >
                              <AlertCircle className="w-4 h-4 text-rose-500" />
                              <span>Something went wrong. Please try again.</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <button
                        type="submit"
                        disabled={submitStatus === 'submitting'}
                        className="bg-[#0E3975] hover:bg-[#082652] disabled:bg-neutral-400 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md transition-all cursor-pointer duration-300"
                      >
                        {submitStatus === 'submitting' ? (
                          <span>Sending message...</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4 text-[#EAF2FC]" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </section>

        {/* FAQs */}
        <section className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm space-y-8 max-w-4xl mx-auto text-left">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block mb-2 bg-[#EAF2FC] px-3 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Support
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0E3975]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div 
                  key={faq.q} 
                  className="border-b border-neutral-100 pb-4 transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center text-left py-3 text-[#0E3975] font-display font-bold text-sm sm:text-base hover:text-[#082652] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={cn("w-4 h-4 text-[#0E3975] transition-transform duration-300 shrink-0", isOpen && "rotate-180")} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[#475569] text-xs sm:text-sm font-light leading-relaxed font-sans pt-1 pb-3">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

      </div>

    </div>
  );
}
