import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Maximize2,
  PhoneMissed,
  RotateCcw,
  ShieldAlert,
  Timer,
  Users,
} from 'lucide-react';
import {SAFEPING_PROJECT, type SafePingModule} from '../data/portfolioData';

interface SafePingShowcaseProps {
  onOpenCaseStudy: () => void;
}

const MODULE_ICONS: Record<SafePingModule['id'], typeof ShieldAlert> = {
  sos: ShieldAlert,
  contacts: Users,
  location: MapPin,
  countdown: Timer,
  'missed-call': PhoneMissed,
};

type SimulationPhase = 'idle' | 'counting' | 'dispatched' | 'cancelled';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function SafePingShowcase({onOpenCaseStudy}: SafePingShowcaseProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<SafePingModule['id']>('sos');
  const [simPhase, setSimPhase] = useState<SimulationPhase>('idle');
  const [secondsLeft, setSecondsLeft] = useState(5);

  const activeModule =
    SAFEPING_PROJECT.modules.find((mod) => mod.id === selectedModuleId) ??
    SAFEPING_PROJECT.modules[0];

  useEffect(() => {
    if (simPhase !== 'counting') {
      return;
    }
    if (secondsLeft <= 0) {
      setSimPhase('dispatched');
      return;
    }
    const timerId = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timerId);
  }, [simPhase, secondsLeft]);

  const handleStartCountdown = () => {
    setSecondsLeft(5);
    setSimPhase('counting');
  };

  const handleCancelCountdown = () => {
    setSimPhase('cancelled');
  };

  const handleTriggerImmediate = () => {
    setSecondsLeft(0);
    setSimPhase('dispatched');
  };

  const handleResetSim = () => {
    setSecondsLeft(5);
    setSimPhase('idle');
  };

  return (
    <section id="safeping" className="border-b border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">
              <span>02. Featured Android Build</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">{SAFEPING_PROJECT.technology.join(' · ')}</span>
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {SAFEPING_PROJECT.title} — {SAFEPING_PROJECT.subtitle}
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-slate-300">
              {SAFEPING_PROJECT.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCaseStudy}
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-white/15 bg-[#111622] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/30 hover:bg-white/10 whitespace-nowrap shrink-0 md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <Maximize2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
            <span>Read Project Breakdown</span>
          </button>
        </motion.div>

        {/* Main 2-Column Case Study Grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Feature Module Explorer */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, ease: EASE_OUT_EXPO}}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#0D1119] p-1">
              {SAFEPING_PROJECT.modules.map((mod) => {
                const isActive = mod.id === selectedModuleId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModuleId(mod.id)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {mod.shortLabel}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.2, ease: EASE_OUT_EXPO}}
                className="mt-6 rounded-2xl border border-white/10 bg-[#111622] p-6 sm:p-8"
              >
                {(() => {
                  const Icon = MODULE_ICONS[activeModule.id];
                  return (
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080B12] text-blue-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-400">Core Module</p>
                        <h3 className="mt-0.5 font-display text-xl font-semibold text-white">
                          {activeModule.title}
                        </h3>
                      </div>
                    </div>
                  );
                })()}

                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  {activeModule.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-400">Implementation Focus</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                      {activeModule.implementation}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400">Safety Purpose</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                      {activeModule.userOutcome}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Project Execution & Future Roadmap Notes */}
            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Development Responsibilities
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {SAFEPING_PROJECT.projectWork}
                </p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Discussed Future Enhancement
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {SAFEPING_PROJECT.futureEnhancement}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive SafePing Countdown & SOS Workflow Preview */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO}}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/10 bg-[#111622] p-6 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-slate-400">Interactive Workflow Preview</p>
                  <h3 className="mt-0.5 font-display text-base font-semibold text-white">
                    SafePing Safety Countdown
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400">Java · Android</span>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#050505] p-5">
                {simPhase === 'idle' && (
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#111622] text-blue-400">
                      <ShieldAlert className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      Ready to test SOS flow
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      Preview how SafePing combines a 5-second cancellation buffer with emergency
                      contact dispatch.
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={handleStartCountdown}
                        className="flex-1 min-h-[44px] rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                      >
                        Start Countdown
                      </button>
                      <button
                        type="button"
                        onClick={handleTriggerImmediate}
                        className="flex-1 min-h-[44px] rounded-lg border border-white/15 bg-[#111622] px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                      >
                        Trigger SOS Now
                      </button>
                    </div>
                  </div>
                )}

                {simPhase === 'counting' && (
                  <div className="text-center">
                    <p className="text-xs font-medium text-amber-300">
                      Safety Countdown Active
                    </p>
                    <p className="mt-3 font-mono text-5xl font-semibold text-white tabular-nums">
                      00:0{secondsLeft}
                    </p>
                    <p className="mt-3 text-sm text-slate-300">
                      Alert will dispatch to trusted contacts if not cancelled.
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={handleCancelCountdown}
                        className="flex-1 min-h-[44px] rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        Cancel Alert
                      </button>
                      <button
                        type="button"
                        onClick={handleTriggerImmediate}
                        className="flex-1 min-h-[44px] rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-500 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                      >
                        Send Immediately
                      </button>
                    </div>
                  </div>
                )}

                {simPhase === 'dispatched' && (
                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-600/20 text-rose-400">
                      <AlertTriangle className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-3 font-display text-lg font-semibold text-white">
                      SOS Alert Prepared
                    </p>
                    <p className="mt-1.5 text-sm text-slate-300">
                      Trusted contacts receive the emergency alert along with location context.
                    </p>
                    <div className="mt-4 rounded-lg border border-white/10 bg-[#111622] px-4 py-3 text-left text-xs text-slate-300 space-y-1.5">
                      <p>
                        <span className="text-slate-500">Step 1:</span> Trusted contacts selected
                      </p>
                      <p>
                        <span className="text-slate-500">Step 2:</span> Location context attached
                      </p>
                      <p>
                        <span className="text-slate-500">Step 3:</span> Missed-call check armed
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetSim}
                      className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#111622] px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Reset Preview</span>
                    </button>
                  </div>
                )}

                {simPhase === 'cancelled' && (
                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-3 font-display text-lg font-semibold text-white">
                      Countdown Cancelled
                    </p>
                    <p className="mt-1.5 text-sm text-slate-300">
                      No emergency message was dispatched. Accidental trigger prevented.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetSim}
                      className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#111622] px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Run Again</span>
                    </button>
                  </div>
                )}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Interactive UI demonstration of SafePing&apos;s safety countdown behavior described in
                the project portfolio.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
