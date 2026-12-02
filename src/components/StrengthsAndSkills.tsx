import {useState} from 'react';
import {motion} from 'motion/react';
import {CORE_STRENGTHS, PORTFOLIO_PROFILE, TECHNICAL_SKILLS, type StrengthItem} from '../data/portfolioData';

type FilterCategory = 'all' | StrengthItem['category'];

const FILTER_OPTIONS: {id: FilterCategory; label: string}[] = [
  {id: 'all', label: 'All Strengths'},
  {id: 'analytical', label: 'Analysis & Thinking'},
  {id: 'execution', label: 'Planning & Delivery'},
  {id: 'collaboration', label: 'Collaboration'},
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function StrengthsAndSkills() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

  const visibleStrengths =
    activeFilter === 'all'
      ? CORE_STRENGTHS
      : CORE_STRENGTHS.filter((item) => item.category === activeFilter);

  return (
    <section id="profile" className="border-b border-white/10 bg-[#0A0D14]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* Profile & Career Direction Narrative */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
          className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-blue-400">Profile</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              Learning by building across software and execution.
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-slate-300">
              {PORTFOLIO_PROFILE.profileNarrative}
            </p>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-white/10 lg:pl-10">
            <p className="text-sm font-medium text-slate-400">Career Direction</p>
            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
              A hybrid foundation across engineering and project delivery
            </h3>
            <p className="mt-4 text-base font-medium leading-relaxed text-slate-300">
              {PORTFOLIO_PROFILE.careerDirection}
            </p>
          </div>
        </motion.div>

        {/* Core Strengths with Interactive Filter */}
        <div id="capabilities" className="pt-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-blue-400">Core Strengths</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Nine habits guiding how I plan and build
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter strengths by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#050505] p-1 self-start md:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    aria-pressed={isActive}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStrengths.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.1}}
                transition={{duration: 0.35, delay: index * 0.03, ease: EASE_OUT_EXPO}}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111622] p-6 transition-colors duration-150 hover:border-white/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                    <span>{item.categoryLabel}</span>
                    <span className="font-mono tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Skills & Developing Interests */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-14 lg:grid-cols-12">
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
            className="lg:col-span-7"
          >
            <p className="text-sm font-medium text-blue-400">Technical Skills</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Hands-on project experience
            </h3>

            <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111622]">
              {TECHNICAL_SKILLS.handsOn.map((skill) => (
                <div key={skill.name} className="px-6 py-4">
                  <p className="font-display text-base font-semibold text-white">
                    {skill.name}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {skill.context}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO}}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-slate-400">Developing Interests</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Areas I am continuing to explore
            </h3>

            <div className="mt-6 space-y-4">
              {TECHNICAL_SKILLS.developingInterests.map((interest) => (
                <div
                  key={interest.name}
                  className="rounded-2xl border border-white/10 bg-[#111622] p-6 transition-colors duration-150 hover:border-white/25"
                >
                  <p className="font-display text-base font-semibold text-white">
                    {interest.name}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {interest.context}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
