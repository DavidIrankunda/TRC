'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, CheckCircle, Send, Users, BookOpen, Landmark, Activity, AlertCircle, ExternalLink, ArrowRight
} from 'lucide-react';
import { DONATE_URL } from '@/lib/constants';

const PARTNERSHIP_AREAS = [
  {
    title: 'Fellowship Ministry',
    icon: Users,
    description: 'Supporting discipleship, worship and spiritual growth.',
    highlights: ['Weekly Worship Gatherings', 'Bible Discipleship', 'Youth & Next-Gen', 'Pastoral Leadership']
  },
  {
    title: 'Education Ministry',
    icon: BookOpen,
    description: 'Supporting children, students and educational opportunities.',
    highlights: ['Zero Child Dropout', 'English Pathway', 'High School Outreaches', 'Student Supplies']
  },
  {
    title: 'Economic Development Ministry',
    icon: Landmark,
    description: 'Supporting entrepreneurship, savings and financial empowerment.',
    highlights: ['TRC Christian Fund', 'Village Savings Groups', 'Gift Festival', 'Small Business Mentorship']
  },
  {
    title: 'Body As God\'s Temple Ministry',
    icon: Activity,
    description: 'Supporting health, elderly care, housing and community wellbeing.',
    highlights: ['Elderly Nursing Home', 'Homes for Families', 'TRC Sports Outreach', 'Gospel Cup Tournament']
  }
];

export default function PartnerPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    department: 'Education Development Ministry',
    departmentOther: '',
    supportType: 'Financial Support',
    supportTypeOther: '',
    message: ''
  });

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    if (formData.department === 'Other' && !formData.departmentOther.trim()) {
      setSubmitStatus('error');
      return;
    }

    if (formData.supportType === 'Other' && !formData.supportTypeOther.trim()) {
      setSubmitStatus('error');
      return;
    }

    setSubmitStatus('submitting');

    const finalDepartment = formData.department === 'Other' ? `Other: ${formData.departmentOther}` : formData.department;
    const finalSupportType = formData.supportType === 'Other' ? `Other: ${formData.supportTypeOther}` : formData.supportType;

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@trcmin.org.rw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          organization: formData.organization || 'N/A',
          email: formData.email,
          phone: formData.phone,
          department: finalDepartment,
          supportType: finalSupportType,
          message: formData.message,
          _subject: `New TRC Partner Form Submission from ${formData.fullName}`
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          fullName: '',
          organization: '',
          email: '',
          phone: '',
          department: 'Education Development Ministry',
          departmentOther: '',
          supportType: 'Financial Support',
          supportTypeOther: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus('error');
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20 space-y-20 text-[#1E293B]">
      
      {/* Hero Banner */}
      <div className="relative bg-[#0E3975] text-white pt-32 pb-20 text-center overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EAF2FC]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 relative z-10 space-y-4">
          <span className="text-[#EAF2FC] font-mono text-xs uppercase tracking-widest block font-bold bg-white/10 px-4 py-1 rounded-full w-fit mx-auto border border-white/15">
            Kingdom Collaboration
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight">
            Partner With The Return Celebration
          </h1>
          <p className="text-sm font-light text-[#EAF2FC]/90 max-w-2xl mx-auto mt-4 leading-relaxed font-sans">
            Join us in restoring lives, strengthening families and transforming communities.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF2FC] text-[#0E3975] font-bold px-7 py-3.5 rounded-full text-xs sm:text-sm shadow-lg transition-all duration-300"
            >
              <Heart className="w-4 h-4 fill-[#0E3975] shrink-0" />
              <span>Donate Online</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75 shrink-0" />
            </a>
            <a
              href="#partner-form-section"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold px-6 py-3.5 rounded-full text-xs sm:text-sm transition-all duration-300"
            >
              <span>Become A Partner</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Intro Section */}
        <section className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm text-center max-w-4xl mx-auto space-y-4">
          <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3.5 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
            Become A Partner
          </span>
          <h2 className="text-3xl font-display font-bold text-[#0E3975]">
            Expand God&apos;s Work Together
          </h2>
          <p className="text-[#475569] text-sm sm:text-base font-light leading-relaxed font-sans max-w-2xl mx-auto">
            Your partnership helps us expand discipleship, education, economic empowerment and community transformation initiatives across all four ministries.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0E3975] hover:bg-[#082652] text-white font-bold px-7 py-3.5 rounded-full text-xs sm:text-sm shadow-md transition-all duration-300"
            >
              <Heart className="w-4 h-4 fill-white shrink-0" />
              <span>Give Directly Online</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
            </a>
          </div>
        </section>

        {/* Partnership Areas Grid */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3.5 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Impact Sectors
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975]">
              Partnership Ministries
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNERSHIP_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div key={area.title} className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-[#EAF2FC] text-[#0E3975] rounded-2xl w-fit border border-[#0E3975]/15">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-display font-bold text-[#0E3975] leading-snug">
                      {area.title}
                    </h3>
                    <p className="text-xs text-[#475569] font-light leading-relaxed font-sans">
                      {area.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-neutral-100 space-y-1.5">
                    {area.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0E3975]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0E3975]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
 
        {/* Official Ministry & Church Partners Section */}
        <section className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm max-w-4xl mx-auto text-left space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-[#0E3975] font-mono text-xs uppercase tracking-widest font-bold block bg-[#EAF2FC] px-3.5 py-1 rounded-full w-fit mx-auto border border-[#0E3975]/15">
              Kingdom Alliances
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975]">
              Official Ministry &amp; Church Partners
            </h2>
            <p className="text-[#64748B] text-xs sm:text-sm font-light leading-relaxed font-sans">
              We collaborate with churches and strategic partners that share our commitment to spiritual restoration, youth sponsorship, and community care.
            </p>
          </div>

          <div className="bg-[#FAF9F6] border border-neutral-200/80 rounded-[28px] p-6 sm:p-8 relative group">
            <div className="absolute top-6 right-6 text-[#64748B] group-hover:text-[#0E3975] transition-colors">
              <ExternalLink className="w-4 h-4" />
            </div>

            <div className="mb-6 flex items-center justify-start">
              <a 
                href="https://www.thepointlewiston.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative w-48 h-14 block hover:scale-102 transition-transform duration-300"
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

            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-display font-bold text-[#0E3975] flex items-center gap-2">
                The Point Church
                <span className="text-[10px] bg-[#EAF2FC] text-[#0E3975] border border-[#0E3975]/15 font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-full uppercase">
                  Partner
                </span>
              </h3>
              <p className="text-[#475569] font-light text-xs sm:text-sm leading-relaxed font-sans">
                The Point Church is a faith-centered community collaborating with The Return Celebration (TRC) to bring spiritual hope, student sponsorships, and community care to families in Maine and globally.
              </p>
              
              <div className="pt-3 border-t border-neutral-200">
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
        </section>

        {/* Form Section */}
        <section id="partner-form-section" className="bg-white rounded-[32px] p-8 sm:p-12 border border-neutral-200/80 shadow-sm max-w-3xl mx-auto text-left space-y-8">
          <div className="space-y-2 text-center">
            <div className="p-3 bg-[#EAF2FC] rounded-full w-fit mx-auto text-[#0E3975] border border-[#0E3975]/15">
              <Heart className="w-5 h-5 fill-[#0E3975]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0E3975]">
              Become A Partner
            </h2>
            <p className="text-[#64748B] text-xs sm:text-sm font-light font-sans leading-relaxed max-w-lg mx-auto">
              Complete the partner form below. Our leadership team will connect with you to align our shared mission.
            </p>
          </div>

          {/* Quick Direct Giving Callout */}
          <div className="bg-[#EAF2FC]/70 border border-[#0E3975]/15 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left space-y-0.5">
              <h3 className="text-sm font-display font-bold text-[#0E3975]">Prefer to give right away?</h3>
              <p className="text-xs text-[#475569] font-light">
                Make a secure one-time or recurring gift through our online giving portal.
              </p>
            </div>
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0E3975] hover:bg-[#082652] text-white text-xs font-bold px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300 shrink-0"
            >
              <Heart className="w-3.5 h-3.5 fill-white shrink-0" />
              <span>Donate Now</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
            </a>
          </div>

          <AnimatePresence mode="wait">
            {submitStatus === 'success' ? (
              <motion.div
                key="partner-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-[#FAF9F6] border border-emerald-100 rounded-3xl p-8 text-center space-y-6"
              >
                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full w-fit mx-auto border border-emerald-100">
                  <CheckCircle className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold text-[#0E3975]">
                    Partner Submission Received
                  </h3>
                  <p className="text-[#475569] text-sm font-light leading-relaxed max-w-md mx-auto">
                    Thank you for your interest in partnering with TRC. Our team will contact you soon.
                  </p>
                </div>
                <div>
                  <button
                    onClick={() => setSubmitStatus('idle')}
                    className="bg-[#0E3975] hover:bg-[#082652] text-white font-bold px-8 py-3 rounded-full text-xs shadow-md transition-all cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="partner-form"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                      Organization Name (Optional)
                    </label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      placeholder="Church or Organization"
                      className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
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
                      className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Phone number"
                      className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                      Partnership Ministry <span className="text-rose-500">*</span>
                    </label>
                    <select
                      name="department"
                      required
                      value={formData.department}
                      onChange={handleInputChange}
                      className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none text-[#1E293B]"
                    >
                      <option value="Education Development Ministry">Education Development Ministry</option>
                      <option value="Spiritual Development Ministry">Spiritual Development Ministry</option>
                      <option value="Economic Empowerment Ministry">Economic Empowerment Ministry</option>
                      <option value="Health & Physical Development Ministry">Health &amp; Physical Development Ministry</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                      Support Type <span className="text-rose-500">*</span>
                    </label>
                    <select
                      name="supportType"
                      required
                      value={formData.supportType}
                      onChange={handleInputChange}
                      className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none text-[#1E293B]"
                    >
                      <option value="Financial Support">Financial Support</option>
                      <option value="Volunteer Support">Volunteer Support</option>
                      <option value="Prayer Partnership">Prayer Partnership</option>
                      <option value="Resource Support">Resource Support</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Conditional Fields for "Other" */}
                <AnimatePresence>
                  {formData.department === 'Other' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                        Specify Ministry <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="departmentOther"
                        required={formData.department === 'Other'}
                        value={formData.departmentOther}
                        onChange={handleInputChange}
                        placeholder="Custom department name..."
                        className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {formData.supportType === 'Other' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <label className="text-xs uppercase font-mono tracking-wider text-[#64748B] font-bold block mb-1.5">
                        Specify Support Type <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="supportTypeOther"
                        required={formData.supportType === 'Other'}
                        value={formData.supportTypeOther}
                        onChange={handleInputChange}
                        placeholder="Custom support details..."
                        className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B]"
                      />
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
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your heart or vision for partnership..."
                    className="w-full bg-[#FAF9F6] border border-neutral-200 focus:bg-white focus:border-[#0E3975] px-4 py-3 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#0E3975] text-[#1E293B] resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="min-h-[24px]">
                    {submitStatus === 'error' && (
                      <div className="flex items-center gap-1.5 text-rose-600 text-xs font-semibold">
                        <AlertCircle className="w-4 h-4 text-rose-500" />
                        <span>Please fill in all required fields.</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitStatus === 'submitting'}
                    className="bg-[#0E3975] hover:bg-[#082652] disabled:bg-neutral-400 text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 text-xs sm:text-sm shadow-md transition-all cursor-pointer w-full sm:w-auto"
                  >
                    {submitStatus === 'submitting' ? (
                      <span>Submitting...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#EAF2FC]" />
                        <span>Become A Partner</span>
                      </>
                    )}
                  </button>
                </div>

              </motion.form>
            )}
          </AnimatePresence>
        </section>

      </div>

    </div>
  );
}
