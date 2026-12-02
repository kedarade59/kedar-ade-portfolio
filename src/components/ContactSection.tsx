import {useState, type FormEvent} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, Check, Copy, FileDown, Mail, MapPin, Send} from 'lucide-react';
import {PORTFOLIO_PROFILE} from '../data/portfolioData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('Internship / Collaboration');
  const [message, setMessage] = useState('');
  const [draftNote, setDraftNote] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setDraftNote(`Email address: ${PORTFOLIO_PROFILE.email}`);
    }
  };

  const handleSendEmailDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `${topic}${senderName.trim() ? ` — ${senderName.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      message.trim() ||
        `Hi Kedar,\n\nI reviewed your portfolio and would love to connect regarding ${topic.toLowerCase()}.\n`
    );
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
    setDraftNote('Opening your default email application with this message pre-filled.');
  };

  return (
    <section id="contact" className="bg-[#0A0D14]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-400">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              Open to learning, software projects, and collaboration
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-slate-300">
              Thank you for taking the time to learn about my work and interests. Reach out directly
              by email or connect on LinkedIn and GitHub.
            </p>

            <div className="mt-8 space-y-3">
              {/* Email Row with Copy */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111622] px-4 py-3.5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">Email</p>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="mt-0.5 block truncate text-sm font-semibold text-white hover:text-blue-400"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#050505] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111622] px-4 py-3.5 transition-colors hover:border-white/25"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">LinkedIn</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">
                    {PORTFOLIO_PROFILE.linkedinHandle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>

              {/* GitHub */}
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111622] px-4 py-3.5 transition-colors hover:border-white/25"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">GitHub</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">
                    {PORTFOLIO_PROFILE.githubHandle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>

              {/* Location */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111622] px-4 py-3.5">
                <div>
                  <p className="text-xs font-medium text-slate-400">Location</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {PORTFOLIO_PROFILE.location}
                  </p>
                </div>
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </div>
            </div>

            <div className="mt-6">
              <a
                href={PORTFOLIO_PROFILE.pdfPath}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#111622] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <FileDown className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Open Original Portfolio PDF</span>
              </a>
            </div>
          </div>

          {/* Right: Direct Email Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSendEmailDraft}
              className="rounded-2xl border border-white/10 bg-[#111622] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#050505] text-blue-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Compose an email to Kedar
                  </h3>
                  <p className="text-xs text-slate-400">
                    Prepares a pre-filled email addressed to {PORTFOLIO_PROFILE.email}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Ananya Deshmukh"
                    className="mt-1.5 w-full min-h-[44px] rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-300">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full min-h-[44px] rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Internship / Collaboration">Internship / Collaboration</option>
                    <option value="Voice AI Work Assistant">Voice AI Work Assistant</option>
                    <option value="SafePing Project Inquiry">SafePing Project Inquiry</option>
                    <option value="AI/ML & Project Management">AI/ML &amp; Project Management</option>
                    <option value="General Hello">General Hello</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about a project, learning opportunity, or role..."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              {draftNote && (
                <p className="mt-4 rounded-lg border border-blue-500/30 bg-blue-950/40 px-3.5 py-2.5 text-xs font-medium text-blue-200">
                  {draftNote}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Sends directly via your system email client.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
