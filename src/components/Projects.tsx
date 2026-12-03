import { useState } from 'react';
import { ExternalLink, FolderGit2, Info } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function Projects() {
  const [activePlaceholder, setActivePlaceholder] = useState<'GitHub' | 'Live Demo' | null>(null);

  const handlePlaceholderClick = (linkType: 'GitHub' | 'Live Demo') => {
    setActivePlaceholder((prev) => (prev === linkType ? null : linkType));
  };

  const placeholderNotice = activePlaceholder
    ? `${activePlaceholder} link placeholder — ready to be updated once the ${FEATURED_PROJECT.title} ${
        activePlaceholder === 'GitHub' ? 'repository' : 'deployment'
      } URL is published.`
    : null;

  return (
    <section id="projects" className="border-b border-white/[0.06] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-300">Selected Work</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Project
          </h2>
        </div>

        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0F20]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Visual cover */}
            <div className="relative aspect-[16/10] border-b border-white/10 bg-[#080C1A] lg:col-span-6 lg:aspect-auto lg:min-h-[320px] lg:border-b-0 lg:border-r">
              <ResilientImage
                src={FEATURED_PROJECT.imageSrc}
                alt={FEATURED_PROJECT.imageAlt}
                fallbackTitle={FEATURED_PROJECT.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F20]/70 via-transparent to-transparent"
              />
            </div>

            {/* Project details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-violet-300">
                  <span>Featured Project</span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span className="text-slate-400">{FEATURED_PROJECT.subtitle}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {FEATURED_PROJECT.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {FEATURED_PROJECT.description}
                </p>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {FEATURED_PROJECT.githubUrl ? (
                    <a
                      href={FEATURED_PROJECT.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#111731] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-violet-400/50 hover:bg-[#171F40] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <FolderGit2 className="h-4 w-4 text-violet-300" aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlaceholderClick('GitHub')}
                      aria-expanded={activePlaceholder === 'GitHub'}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#111731] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <FolderGit2 className="h-4 w-4 text-violet-300" aria-hidden="true" />
                      <span>GitHub (Placeholder)</span>
                    </button>
                  )}

                  {FEATURED_PROJECT.liveDemoUrl ? (
                    <a
                      href={FEATURED_PROJECT.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-all hover:from-violet-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlaceholderClick('Live Demo')}
                      aria-expanded={activePlaceholder === 'Live Demo'}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600/80 to-purple-600/80 px-4 py-2.5 text-sm font-medium text-white transition-all hover:from-violet-600 hover:to-purple-600 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <span>Live Demo (Placeholder)</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {placeholderNotice && (
                  <p
                    role="status"
                    className="mt-4 flex items-start gap-2 rounded-lg border border-violet-400/20 bg-violet-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-violet-200"
                  >
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                    <span>{placeholderNotice}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
