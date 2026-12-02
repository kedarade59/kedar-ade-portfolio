import {motion} from 'motion/react';
import {APPROACH_STEPS, EDUCATION_INFO} from '../data/portfolioData';

const MARQUEE_PHRASES = [
  'voice ai assistant',
  'problem solving',
  'feature planning',
  'java & android studio',
  'ui/ux fundamentals',
  'project delivery',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ApproachAndEducation() {
  return (
    <section id="education" className="border-b border-white/10 bg-[#050505]">
      {/* Subtle Editorial Marquee Divider */}
      <div className="overflow-hidden border-b border-white/10 bg-[#0A0D14] py-3.5" aria-hidden="true">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap text-xs font-medium text-slate-400">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-8">
              <span>{phrase}</span>
              <span className="text-slate-700">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* How I Approach Projects */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
        >
          <p className="text-sm font-medium text-blue-400">How I Approach Projects</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
            From understanding people to shipping iterative fixes
          </h2>
          <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-300">
            I like to start by understanding the problem and the people affected by it. From there,
            I break the idea into features, work through implementation challenges, test what I build
            and look for ways to improve the experience.
          </p>

          <div className="mt-10 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111622] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {APPROACH_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={`p-6 ${
                  idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
                } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10 lg:border-l-0' : ''}`}
              >
                <span className="font-mono text-sm font-medium text-blue-400 tabular-nums">
                  {step.number}.
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO}}
          className="mt-16 border-t border-white/10 pt-14"
        >
          <p className="text-sm font-medium text-blue-400">Education</p>
          <div className="mt-4 grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#111622] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                {EDUCATION_INFO.degree}
              </h2>
              <p className="mt-1 text-base font-medium text-slate-200">
                {EDUCATION_INFO.field}
              </p>
              <p className="mt-3 text-sm text-slate-400">
                {EDUCATION_INFO.institution}
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span>{EDUCATION_INFO.location}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  {EDUCATION_INFO.timelineNote}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white tabular-nums">
                  {EDUCATION_INFO.timeline}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">
                  {EDUCATION_INFO.statusLabel}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  {EDUCATION_INFO.status}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
