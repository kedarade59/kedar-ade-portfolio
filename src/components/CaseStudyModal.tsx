import {useEffect} from 'react';
import {X} from 'lucide-react';
import {SAFEPING_PROJECT} from '../data/portfolioData';

interface CaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CaseStudyModal({isOpen, onClose}: CaseStudyModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="safeping-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111622] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-medium text-blue-400">
              <span>Featured Project</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">{SAFEPING_PROJECT.technology.join(' · ')}</span>
            </p>
            <h2
              id="safeping-modal-title"
              className="mt-1 font-display text-2xl font-bold text-white"
            >
              {SAFEPING_PROJECT.title} — {SAFEPING_PROJECT.subtitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project breakdown"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#050505] text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Overview</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {SAFEPING_PROJECT.summary}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">
              Implemented Capabilities
            </h3>
            <div className="mt-3 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#080B12]">
              {SAFEPING_PROJECT.modules.map((mod) => (
                <div key={mod.id} className="p-4">
                  <p className="font-display text-sm font-semibold text-white">{mod.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{mod.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                My Role &amp; Execution
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {SAFEPING_PROJECT.projectWork}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Future Enhancement
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {SAFEPING_PROJECT.futureEnhancement}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
