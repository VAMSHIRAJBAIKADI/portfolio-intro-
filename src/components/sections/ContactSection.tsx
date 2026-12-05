import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { MagneticButton } from '../ui/MagneticButton';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:vamshiraj8688@gmail.com?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  )}`;

  return (
    <footer
      id="contact"
      className="relative bg-[#050505] text-white pt-24 lg:pt-36 pb-12 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Bold Headline & Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-[#A3E635]">
              06. Contact
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.75rem,6.5vw,5.75rem)] font-extrabold leading-[0.94] tracking-tight text-white text-balance">
              HAVE AN IDEA?
              <span className="block text-[#8B5CF6]">LET&apos;S BUILD IT.</span>
            </h2>

            <p className="mt-6 text-lg font-medium text-[#A3E635]">
              Open to Remote Internship Opportunities.
            </p>

            <div className="mt-10 space-y-4">
              {/* Email Card */}
              <div className="rounded-2xl bg-[#111111] border border-white/10 p-5 flex items-center justify-between gap-4">
                <a
                  href="mailto:vamshiraj8688@gmail.com"
                  className="flex items-center gap-4 min-w-0 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#8B5CF6]" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs text-[#A1A1AA]">Email</span>
                    <span className="block text-base sm:text-lg font-semibold text-white group-hover:text-[#A3E635] transition-colors truncate">
                      vamshiraj8688@gmail.com
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('vamshiraj8688@gmail.com', 'email')}
                  aria-label="Copy email address"
                  className="px-3.5 py-2 rounded-full border border-white/15 hover:border-white text-xs font-medium text-[#A1A1AA] hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A3E635]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="rounded-2xl bg-[#111111] border border-white/10 p-5 flex items-center justify-between gap-4">
                <a href="tel:8688014939" className="flex items-center gap-4 min-w-0 group">
                  <div className="w-11 h-11 rounded-xl bg-[#3B82F6]/20 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs text-[#A1A1AA]">Phone</span>
                    <span className="block text-base sm:text-lg font-semibold font-mono-code text-white group-hover:text-[#A3E635] transition-colors">
                      8688014939
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('8688014939', 'phone')}
                  aria-label="Copy phone number"
                  className="px-3.5 py-2 rounded-full border border-white/15 hover:border-white text-xs font-medium text-[#A1A1AA] hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A3E635]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-3xl bg-[#111111] border border-white/10 p-8 sm:p-10"
          >
            {submitted ? (
              <div className="py-8 space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-[#A3E635]/20 border border-[#A3E635]/40 flex items-center justify-center">
                  <Check className="w-7 h-7 text-[#A3E635]" />
                </div>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Message Ready to Send
                  </h3>
                  <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed">
                    Thank you, {name}. Your message has been prepared for{' '}
                    <span className="text-white font-medium">vamshiraj8688@gmail.com</span>. Click
                    below to launch your mail client or compose another note.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MagneticButton
                    href={mailtoHref}
                    className="px-6 py-3 rounded-full bg-[#A3E635] hover:bg-[#bef264] text-[#050505] text-xs font-bold tracking-wide"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open Email Client</span>
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-6 py-3 rounded-full border border-white/20 hover:border-white text-white text-xs font-bold tracking-wide transition-colors"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Send a Message</h3>
                  <p className="mt-1.5 text-sm text-[#A1A1AA]">
                    Reach out for remote internships, collaborations, or project conversations.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#F97316]/15 border border-[#F97316]/40 px-4 py-3 text-sm text-[#FED7AA]"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#A1A1AA] mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl bg-[#050505] border border-white/15 focus:border-[#8B5CF6] focus:outline-none px-4 py-3.5 text-sm text-white placeholder:text-[#A1A1AA]/50 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#A1A1AA] mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#050505] border border-white/15 focus:border-[#8B5CF6] focus:outline-none px-4 py-3.5 text-sm text-white placeholder:text-[#A1A1AA]/50 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#A1A1AA] mb-2">
                    Project or Internship Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about what you'd like to build together..."
                    className="w-full rounded-xl bg-[#050505] border border-white/15 focus:border-[#8B5CF6] focus:outline-none px-4 py-3.5 text-sm text-white placeholder:text-[#A1A1AA]/50 transition-colors resize-none"
                    required
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-bold tracking-wide transition-colors"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>

        {/* Clean Minimal Footer */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>© 2026 Baikadi Vamshiraj · B.Tech CSE (AI) at NIAT</p>
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-white hover:text-[#A3E635] transition-colors font-medium"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
