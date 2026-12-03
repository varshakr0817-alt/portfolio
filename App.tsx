/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutEducation } from './components/AboutEducation';
import { Certifications } from './components/Certifications';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ResumeSection } from './components/ResumeSection';
import { SkillsTools } from './components/SkillsTools';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050711] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <AboutEducation />
        <SkillsTools />
        <Projects />
        <Certifications />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
