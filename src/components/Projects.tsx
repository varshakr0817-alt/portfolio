
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-300">
            Selected Work
          </p>

          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>

          <p className="mt-3 text-slate-400">
            Explore some of the projects I have built and worked on.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A0F20] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:shadow-xl hover:shadow-violet-500/5"
            >

              {/* Project Image */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#080C1A]">
                <ResilientImage
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F20]/50 via-transparent to-transparent"
                />
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">

                <div>
                  <p className="text-xs font-medium text-violet-300">
                    {project.subtitle}
                  </p>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {project.description}
                  </p>
                </div>

                {/* Project Links */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#111731] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-violet-400/50 hover:bg-[#171F40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <FolderGit2 className="h-4 w-4 text-violet-300" />
                      GitHub Repository
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-all hover:from-violet-500 hover:to-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}

                </div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
