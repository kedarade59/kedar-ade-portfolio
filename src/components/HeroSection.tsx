import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowDownRight, ArrowUpRight, Mail} from 'lucide-react';
import {HERO_SUMMARY_STRIP, PORTFOLIO_PROFILE} from '../data/portfolioData';

type PortraitMode = 'editorial' | 'formal';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HeroSection() {
  const [portraitMode, setPortraitMode] = useState<PortraitMode>('editorial');
  const [imgError, setImgError] = useState(false);

  const activePortraitSrc =
    portraitMode === 'editorial'
      ? PORTFOLIO_PROFILE.featuredPortraitPath
      : PORTFOLIO_PROFILE.formalPortraitPath;

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10 bg-[#050505]">
      {/* Subtle Architectural Radial Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_75%_30%,rgba(37,99,235,0.16),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Hierarchy */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, ease: EASE_OUT_EXPO}}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium text-blue-400">
                <span>AI/ML Enthusiast</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span>Aspiring Project Manager</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-300">{PORTFOLIO_PROFILE.shortLocation}</span>
              </p>

              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                {PORTFOLIO_PROFILE.heroHeadline}
              </h1>

              <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-300 sm:text-[17px]">
                {PORTFOLIO_PROFILE.heroLead}
              </p>
            </div>

            <div className="mt-9 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-500 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#111622] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-white/30 hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Mail className="h-4 w-4 text-slate-300" aria-hidden="true" />
                  <span>Contact Kedar</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-sm text-slate-400">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-blue-400"
                >
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </a>
                <span className="text-slate-700" aria-hidden="true">
                  /
                </span>
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 font-medium text-slate-300 transition-colors hover:text-blue-400"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="text-slate-700" aria-hidden="true">
                  /
                </span>
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 font-medium text-slate-300 transition-colors hover:text-blue-400"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Animated Portrait Showcase */}
          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 14}}
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO}}
            className="lg:col-span-5"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D1119] p-6">
              {/* Portrait Framing Stage */}
              <div className="relative flex flex-1 items-center justify-center py-4">
                {/* Warm + Cobalt Ambient Rim Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.18)_0%,rgba(37,99,235,0.16)_52%,transparent_72%)] blur-xl"
                />

                {/* Animated Architectural Orbital Ring */}
                <motion.div
                  aria-hidden="true"
                  animate={{rotate: 360}}
                  transition={{duration: 28, repeat: Number.POSITIVE_INFINITY, ease: 'linear'}}
                  className="pointer-events-none absolute h-[286px] w-[286px] rounded-full border border-dashed border-white/15 sm:h-[312px] sm:w-[312px]"
                />

                {/* Cropped Circular Portrait Frame (crops top 1083x1083 cleanly) */}
                <motion.div
                  whileHover={{scale: 1.03}}
                  transition={{duration: 0.25, ease: EASE_OUT_EXPO}}
                  className="relative aspect-square w-[256px] overflow-hidden rounded-full border border-white/20 bg-[#141A26] shadow-2xl sm:w-[280px]"
                >
                  {!imgError ? (
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={portraitMode}
                        src={activePortraitSrc}
                        alt={`Portrait of ${PORTFOLIO_PROFILE.name}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        initial={{opacity: 0, scale: 1.08}}
                        animate={{
                          opacity: 1,
                          scale: portraitMode === 'editorial' ? 1.06 : 1.02,
                        }}
                        exit={{opacity: 0, scale: 0.96}}
                        transition={{duration: 0.35, ease: EASE_OUT_EXPO}}
                        className="h-full w-full object-cover object-top"
                      />
                    </AnimatePresence>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 p-8 text-center">
                      <span className="font-display text-3xl font-bold text-white">KA</span>
                      <span className="mt-2 text-xs text-slate-300">{PORTFOLIO_PROFILE.name}</span>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Portrait Footer + Interactive Portrait Switcher */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {PORTFOLIO_PROFILE.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    B.Tech CSE · AG Patil Institute of Technology
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Switch portrait style"
                  className="flex items-center gap-1 rounded-lg bg-[#050505] p-1 border border-white/10"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setImgError(false);
                      setPortraitMode('editorial');
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      portraitMode === 'editorial'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Suit Portrait
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImgError(false);
                      setPortraitMode('formal');
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      portraitMode === 'formal'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Headshot
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero Split */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO}}
          className="mt-10 grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0D1119] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {HERO_SUMMARY_STRIP.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-4 ${
                idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10 lg:border-l-0' : ''}`}
            >
              <p className="text-xs font-medium text-slate-400">{item.label}</p>
              <p className="mt-1 font-display text-base font-semibold text-white tabular-nums">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{item.subtext}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
