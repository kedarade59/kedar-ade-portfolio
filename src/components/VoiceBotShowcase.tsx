import {useEffect, useState, type FormEvent} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Mic, Send, Square, Volume2} from 'lucide-react';
import {VOICE_AI_PROJECT, type VoiceCommandPreset} from '../data/portfolioData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WAVE_BARS = [0.45, 0.85, 0.65, 1, 0.72, 0.92, 0.55, 0.88, 0.6, 0.78, 0.5, 0.7];

export default function VoiceBotShowcase() {
  const [selectedPreset, setSelectedPreset] = useState<VoiceCommandPreset>(
    VOICE_AI_PROJECT.presets[0]
  );
  const [customCommand, setCustomCommand] = useState('');
  const [customReply, setCustomReply] = useState<{
    command: string;
    intent: string;
    actionItems: string[];
    spokenReply: string;
  } | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const activeInteraction = customReply ?? selectedPreset;

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakResponse = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.02;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
      return;
    }

    // Fallback visual audio-reply animation when SpeechSynthesis is unavailable
    setIsSpeaking(true);
    globalThis.setTimeout(() => setIsSpeaking(false), 3200);
  };

  const handleSelectPreset = (preset: VoiceCommandPreset) => {
    stopSpeaking();
    setCustomReply(null);
    setSelectedPreset(preset);
  };

  const handleRunCustomCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = customCommand.trim();
    if (!trimmed) {
      return;
    }
    stopSpeaking();
    const generated = {
      command: trimmed,
      intent: 'Voice Workflow Command',
      actionItems: [
        `Captured spoken work request: "${trimmed}"`,
        'Broken down into structured task and timeline priority',
        'Prepared concise spoken confirmation reply',
      ],
      spokenReply: `Understood. I have logged "${trimmed}" into your work workflow and organized your next action steps.`,
    };
    setCustomReply(generated);
    setCustomCommand('');
    speakResponse(generated.spokenReply);
  };

  return (
    <section id="projects" className="border-b border-white/10 bg-[#0A0D14]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* Section Kicker */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">
              <span>01. Active Build</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-amber-400">{VOICE_AI_PROJECT.status}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">{VOICE_AI_PROJECT.category}</span>
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {VOICE_AI_PROJECT.title}
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-slate-300">
              {VOICE_AI_PROJECT.summary}
            </p>
          </div>

          <p className="font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
            Voice Command In · Voice Reply Out
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Architecture & Capabilities */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, ease: EASE_OUT_EXPO}}
            className="lg:col-span-6 space-y-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {VOICE_AI_PROJECT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-[#111622] p-5 transition-colors duration-150 hover:border-white/20"
                >
                  <p className="font-display text-sm font-semibold text-white">{item.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400">
                Test Sample Voice Commands
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {VOICE_AI_PROJECT.presets.map((preset) => {
                  const isActive = !customReply && selectedPreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`flex min-h-[44px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                        isActive
                          ? 'border-blue-500/70 bg-blue-600/15 text-white'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="font-medium">&ldquo;{preset.command}&rdquo;</span>
                      <Mic
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-blue-400' : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Voice Command & Spoken Reply Console */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO}}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-white/10 bg-[#111622] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Interactive Bot Prototype
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-white">
                    Voice Command &amp; Audio Reply
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    isSpeaking ? stopSpeaking() : speakResponse(activeInteraction.spokenReply)
                  }
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                    isSpeaking
                      ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                      : 'bg-blue-600 text-white hover:bg-blue-500'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play Voice Reply</span>
                    </>
                  )}
                </button>
              </div>

              {/* Voice Waveform Visualizer */}
              <div className="mt-5 flex h-14 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#050505] px-4">
                {WAVE_BARS.map((height, idx) => (
                  <motion.span
                    key={idx}
                    animate={
                      isSpeaking
                        ? {
                            scaleY: [0.3, height, 0.25, height * 0.9, 0.35],
                          }
                        : {scaleY: 0.22 + (idx % 3) * 0.1}
                    }
                    transition={
                      isSpeaking
                        ? {
                            duration: 0.7 + (idx % 4) * 0.12,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: 'easeInOut',
                            delay: idx * 0.04,
                          }
                        : {duration: 0.2}
                    }
                    className={`h-8 w-1.5 origin-center rounded-full ${
                      isSpeaking ? 'bg-blue-400' : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>

              {/* Command & Structured Work Breakdown */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeInteraction.command}
                  initial={{opacity: 0, y: 8}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -8}}
                  transition={{duration: 0.2, ease: EASE_OUT_EXPO}}
                  className="mt-5 space-y-4"
                >
                  <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
                    <p className="text-xs font-medium text-slate-400">
                      Spoken Command · {activeInteraction.intent}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-white">
                      &ldquo;{activeInteraction.command}&rdquo;
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
                    <p className="text-xs font-medium text-slate-400">Work Actions Organized</p>
                    <ul className="mt-2.5 space-y-2">
                      {activeInteraction.actionItems.map((action) => (
                        <li
                          key={action}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-blue-500/30 bg-blue-950/30 p-4">
                    <p className="text-xs font-medium text-blue-300">Bot Voice Reply</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                      &ldquo;{activeInteraction.spokenReply}&rdquo;
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Try Custom Voice Command Input */}
              <form onSubmit={handleRunCustomCommand} className="mt-5 flex gap-2.5">
                <label htmlFor="voice-command-input" className="sr-only">
                  Enter a sample work command
                </label>
                <input
                  id="voice-command-input"
                  type="text"
                  value={customCommand}
                  onChange={(e) => setCustomCommand(e.target.value)}
                  placeholder="Type a work command to test voice reply..."
                  className="min-h-[44px] flex-1 rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 hover:border-blue-600 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Test Reply</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
