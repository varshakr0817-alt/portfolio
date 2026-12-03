import { useState } from 'react';
import { Download, FileText, Info } from 'lucide-react';

export function ResumeSection() {
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false);

  return (
    <section id="resume" className="border-b border-white/[0.06] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A0F20] via-[#0B1024] to-[#120F26] p-6 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-violet-300">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Curriculum Vitae</span>
                <span className="inline-flex items-center rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-200">
                  Placeholder
                </span>
              </div>

              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Resume
              </h2>

              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Resume placeholder — I am currently compiling my academic coursework, technical
                skills, and project work. A downloadable PDF resume will be uploaded here soon.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => setShowPlaceholderNotice((prev) => !prev)}
                aria-expanded={showPlaceholderNotice}
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition-all duration-150 hover:from-violet-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F20]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {showPlaceholderNotice && (
            <div
              role="status"
              className="mt-6 flex items-start gap-2.5 rounded-lg border border-violet-400/25 bg-violet-500/10 px-4 py-3 text-sm text-violet-200"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
              <span>
                Resume download is currently a placeholder. No resume file has been uploaded yet.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
