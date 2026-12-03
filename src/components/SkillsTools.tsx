import { useState } from 'react';
import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  NotebookPen,
  Palette,
  Terminal
} from 'lucide-react';
import { TECHNICAL_SKILLS, TOOLS, type SkillItem } from '../data/portfolio';

type SkillFilter = 'all' | 'technical' | 'tools';

function getSkillIcon(id: string) {
  switch (id) {
    case 'python':
      return Code2;
    case 'c':
      return Cpu;
    case 'javascript':
      return Braces;
    case 'html':
      return FileCode2;
    case 'css':
      return Palette;
    case 'dbms':
      return Database;
    case 'dsa':
      return Layers;
    case 'vscode':
      return Terminal;
    case 'github':
      return GitBranch;
    case 'vercel':
      return Globe;
    case 'jupyter':
      return NotebookPen;
    default:
      return Code2;
  }
}

function SkillCard({ item }: { item: SkillItem }) {
  const Icon = getSkillIcon(item.id);

  return (
    <div className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#0A0F20] p-4 transition-colors duration-150 hover:border-violet-400/40 hover:bg-[#0E152C]">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#111833] text-violet-300 transition-colors duration-150 group-hover:border-violet-400/30 group-hover:text-violet-200">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h4 className="font-display text-base font-semibold text-white truncate">{item.name}</h4>
        <p className="mt-0.5 text-xs text-slate-400 truncate">{item.groupLabel}</p>
      </div>
    </div>
  );
}

export function SkillsTools() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const showTechnical = activeFilter === 'all' || activeFilter === 'technical';
  const showTools = activeFilter === 'all' || activeFilter === 'tools';

  return (
    <section id="skills" className="border-b border-white/[0.06] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-violet-300">Capabilities &amp; Stack</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical Skills &amp; Tools
            </h2>
          </div>

          {/* Interactive segmented filter */}
          <div
            role="group"
            aria-label="Filter skills and tools"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#0A0F20] p-1"
          >
            {(
              [
                { key: 'all', label: 'All' },
                { key: 'technical', label: 'Technical Skills' },
                { key: 'tools', label: 'Tools' }
              ] as const
            ).map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isActive
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {showTechnical && (
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
                <h3 className="font-display text-lg font-semibold text-white">Technical Skills</h3>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {TECHNICAL_SKILLS.length} core technologies
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TECHNICAL_SKILLS.map((skill) => (
                  <SkillCard key={skill.id} item={skill} />
                ))}
              </div>
            </div>
          )}

          {showTools && (
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
                <h3 className="font-display text-lg font-semibold text-white">
                  Development Tools
                </h3>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {TOOLS.length} tools
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TOOLS.map((tool) => (
                  <SkillCard key={tool.id} item={tool} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
