import { GraduationCap, User } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';

export function AboutEducation() {
  return (
    <section id="about" className="border-b border-white/[0.06] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-300">Background &amp; Academics</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About Me &amp; Education
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* About Me */}
          <div className="rounded-2xl border border-white/10 bg-[#0A0F20] p-6 sm:p-8 lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">About Me</h3>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
              <span className="text-slate-200 font-medium">Areas of Interest</span>
              <span aria-hidden="true">·</span>
              <span>Artificial Intelligence</span>
              <span aria-hidden="true">·</span>
              <span>Machine Learning</span>
              <span aria-hidden="true">·</span>
              <span>Software Development</span>
              <span aria-hidden="true">·</span>
              <span>Problem-Solving</span>
            </div>
          </div>

          {/* Education */}
          <div className="rounded-2xl border border-white/10 bg-[#0A0F20] p-6 sm:p-8 lg:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">Education</h3>
            </div>

            <dl className="divide-y divide-white/[0.08]">
              <div className="py-3.5 first:pt-0">
                <dt className="text-xs font-medium text-slate-400">Institution</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-white">
                  {EDUCATION.institution}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs font-medium text-slate-400">Degree</dt>
                <dd className="mt-1 text-base font-medium text-slate-100">{EDUCATION.degree}</dd>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3.5">
                <div>
                  <dt className="text-xs font-medium text-slate-400">Current Semester</dt>
                  <dd className="mt-1 font-mono text-base font-medium tabular-nums text-violet-300">
                    {EDUCATION.semester}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-400">Expected Graduation</dt>
                  <dd className="mt-1 font-mono text-base font-medium tabular-nums text-violet-300">
                    {EDUCATION.expectedGraduation}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
