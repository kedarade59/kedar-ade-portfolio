/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import ApproachAndEducation from './components/ApproachAndEducation';
import CaseStudyModal from './components/CaseStudyModal';
import ContactSection from './components/ContactSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import SafePingShowcase from './components/SafePingShowcase';
import StrengthsAndSkills from './components/StrengthsAndSkills';
import VoiceBotShowcase from './components/VoiceBotShowcase';
import {PORTFOLIO_PROFILE} from './data/portfolioData';

export default function App() {
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-slate-100">
        <Navbar />

        <main>
          <HeroSection />
          <VoiceBotShowcase />
          <SafePingShowcase onOpenCaseStudy={() => setCaseStudyOpen(true)} />
          <StrengthsAndSkills />
          <ApproachAndEducation />
          <ContactSection />
        </main>

        <footer className="border-t border-white/10 bg-[#050505]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              <span className="text-slate-200">{PORTFOLIO_PROFILE.name}</span>
              <span className="mx-2 text-slate-700" aria-hidden="true">
                ·
              </span>
              <span>{PORTFOLIO_PROFILE.location}</span>
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="transition-colors hover:text-white"
              >
                {PORTFOLIO_PROFILE.email}
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-white"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>

        <CaseStudyModal isOpen={caseStudyOpen} onClose={() => setCaseStudyOpen(false)} />
      </div>
    </MotionConfig>
  );
}
