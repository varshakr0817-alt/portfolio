import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.06] py-14 sm:py-20 lg:py-24">
      {/* Subtle deep navy and violet radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-violet-700/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-[360px] w-[360px] rounded-full bg-indigo-900/20 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm font-medium text-violet-300">
              <span>B.Tech Artificial Intelligence &amp; Machine Learning</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-slate-300">REVA University</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-violet-300 via-purple-300 to-indigo-300 bg-clip-text font-display text-xl font-semibold text-transparent sm:text-2xl">
              {PROFILE.title}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition-all duration-150 hover:from-violet-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050711]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0B1022] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-violet-400/50 hover:bg-[#111731] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050711]"
              >
                <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Abstract AI technology artwork matching split height */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-violet-400/20 bg-[#0A0F20] shadow-2xl shadow-violet-950/30 sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]">
              <ResilientImage
                src={PROFILE.heroGraphicSrc}
                alt={PROFILE.heroGraphicAlt}
                fallbackTitle="AI & Machine Learning"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050711]/60 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
