import { useState } from 'react';
import { Copy, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { RingToCheckButton, EdgeGlowFrame } from './MotionPrimitives';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Game Design Role',
    message: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PERSONAL_INFO.email).catch(() => {});
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject} - ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;

    setStatus({
      type: 'success',
      message: 'Opening your email client with this draft.'
    });
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-about-surface border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-sky-400 mb-2">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif]">
            Get in touch
          </h2>
          <p className="text-[#b4bcc8] text-sm sm:text-base mt-2 leading-relaxed">
            Open to Technical Game Design, Systems Engineering, and Technical Artist roles across AAA and independent studios.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <EdgeGlowFrame
              accentColor="#38bdf8"
              className="p-6 rounded-xl bg-[#10141d] border border-white/[0.09]"
            >
              <div className="relative z-10 space-y-3">
                <div className="text-xs font-mono text-sky-400">Direct email</div>
                <div className="font-mono text-xs sm:text-sm text-white break-all">
                  {PERSONAL_INFO.email}
                </div>
                <RingToCheckButton
                  onClick={handleCopyEmail}
                  doneLabel="Copied to clipboard"
                  icon={<Copy className="w-3.5 h-3.5" />}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#090b10] hover:bg-[#171d29] border border-white/[0.12] text-slate-100 text-xs sm:text-sm font-medium transition-colors"
                >
                  Copy email address
                </RingToCheckButton>
              </div>
            </EdgeGlowFrame>

            <div className="p-6 rounded-xl bg-[#10141d] border border-white/[0.09] space-y-3">
              <div>
                <div className="text-xs font-mono text-[#848e9f] mb-1">Location</div>
                <div className="text-sm font-semibold text-white">
                  London, UK (GMT / BST)
                </div>
                <p className="text-xs text-[#b4bcc8] mt-1 leading-relaxed">
                  Available for hybrid or on-site roles in London and remote work worldwide.
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-3 text-xs font-medium">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-sky-950/50 hover:bg-sky-900/60 text-sky-200 border border-sky-500/35 transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-white/[0.04] hover:bg-white/[0.1] text-slate-200 border border-white/15 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={PERSONAL_INFO.itch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-rose-950/50 hover:bg-rose-900/60 text-rose-200 border border-rose-500/35 transition-colors"
                >
                  Itch.io
                </a>
              </div>
            </div>
          </div>

          <EdgeGlowFrame
            accentColor="#38bdf8"
            className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#10141d] border border-white/[0.09]"
          >
            <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Smith"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090b10] border border-white/[0.12] focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/30 text-white text-sm transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@studio.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090b10] border border-white/[0.12] focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/30 text-white text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090b10] border border-white/[0.12] focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/30 text-white text-sm transition-colors"
                >
                  <option value="Game Design Role">Technical Game Designer Role</option>
                  <option value="Systems / Shader Engineering">Systems / Shader Engineering</option>
                  <option value="Narrative Systems Opportunity">Narrative Architecture Opportunity</option>
                  <option value="Contract / Prototype Project">Contract / Prototype Project</option>
                  <option value="General Conversation">General Conversation</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the role or project..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090b10] border border-white/[0.12] focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/30 text-white text-sm transition-colors resize-none"
                />
              </div>

              <div aria-live="polite">
                {status.message && (
                  <p className={`text-xs ${status.type === 'success' ? 'text-emerald-300' : 'text-rose-400'}`}>
                    {status.message}
                  </p>
                )}
              </div>

              <RingToCheckButton
                type="submit"
                doneLabel="Draft opened"
                icon={<Send className="w-4 h-4" />}
                className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-sky-950/50"
              >
                Open email draft
              </RingToCheckButton>
            </form>
          </EdgeGlowFrame>
        </div>
      </div>
    </section>
  );
}
