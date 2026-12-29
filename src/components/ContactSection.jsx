import { useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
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
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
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
      className="py-20 sm:py-24 bg-[#0c0e14] border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-[#7b8494] mb-2">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif]">
            Get in touch
          </h2>
          <p className="text-[#b4bcc8] text-sm sm:text-base mt-2 leading-relaxed">
            Open to Technical Game Design, Systems Engineering, and Technical Artist roles across AAA and independent studios.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl bg-[#11141b] border border-white/[0.09]">
              <div className="text-xs font-mono text-[#7b8494] mb-2">Email</div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#0a0c10] hover:bg-[#171b24] border border-white/[0.1] text-white font-mono text-xs sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="truncate">{PERSONAL_INFO.email}</span>
                {copied ? (
                  <Check className="w-4 h-4 text-sky-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-[#b4bcc8] shrink-0" />
                )}
              </button>
              <div aria-live="polite" className="min-h-[20px]">
                {copied && (
                  <p className="text-xs text-sky-400 mt-2">Copied to clipboard.</p>
                )}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#11141b] border border-white/[0.09] space-y-3">
              <div>
                <div className="text-xs font-mono text-[#7b8494] mb-1">Location</div>
                <div className="text-sm font-semibold text-white">
                  London, UK (GMT / BST)
                </div>
                <p className="text-xs text-[#b4bcc8] mt-1 leading-relaxed">
                  Available for hybrid or on-site roles in London and remote work worldwide.
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-5 text-xs font-medium text-[#b4bcc8]">
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white">
                  LinkedIn
                </a>
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white">
                  GitHub
                </a>
                <a href={PERSONAL_INFO.itch} target="_blank" rel="noopener noreferrer" className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white">
                  Itch.io
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#11141b] border border-white/[0.09]">
            <form onSubmit={handleSubmit} className="space-y-4">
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
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0a0c10] border border-white/[0.12] focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/30 text-white text-sm transition-colors"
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
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0a0c10] border border-white/[0.12] focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/30 text-white text-sm transition-colors"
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0a0c10] border border-white/[0.12] focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/30 text-white text-sm transition-colors"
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0a0c10] border border-white/[0.12] focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/30 text-white text-sm transition-colors resize-none"
                />
              </div>

              <div aria-live="polite">
                {status.message && (
                  <p className={`text-xs ${status.type === 'success' ? 'text-sky-400' : 'text-rose-400'}`}>
                    {status.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Send className="w-4 h-4" />
                <span>Open email draft</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
