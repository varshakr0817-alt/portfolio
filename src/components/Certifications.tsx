import { useEffect, useState, type FormEvent } from 'react';
import { Award, Plus, Trash2, X } from 'lucide-react';
import { INITIAL_CERTIFICATIONS, type CertificationItem } from '../data/portfolio';

const STORAGE_KEY = 'varsha_portfolio_custom_certifications_v1';

export function Certifications() {
  const [customCertifications, setCustomCertifications] = useState<CertificationItem[]>(() => {
    if (typeof window === 'undefined') {
      return [];
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read issues
    }
    return [];
  });

  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customCertifications));
    } catch {
      // Ignore storage write issues
    }
  }, [customCertifications]);

  const allCertifications = [...INITIAL_CERTIFICATIONS, ...customCertifications];

  const handleAddSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = newTitle.trim();
    const trimmedCategory = newCategory.trim() || 'Coursework & Training';

    if (!trimmedTitle) {
      setErrorMessage('Please enter a certification title.');
      return;
    }

    const item: CertificationItem = {
      id: `custom-${Date.now()}`,
      title: trimmedTitle,
      category: trimmedCategory,
      isDefault: false
    };

    setCustomCertifications((prev) => [...prev, item]);
    setNewTitle('');
    setNewCategory('');
    setErrorMessage(null);
    setIsAdding(false);
  };

  const handleRemoveCustom = (id: string) => {
    setCustomCertifications((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section id="certifications" className="border-b border-white/[0.06] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-violet-300">Credentials &amp; Learning</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Certifications
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsAdding((prev) => !prev);
              setErrorMessage(null);
            }}
            className="inline-flex min-h-[40px] w-fit items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0A0F20] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            {isAdding ? (
              <>
                <X className="h-4 w-4 text-slate-300" aria-hidden="true" />
                <span>Cancel</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>Add Certification</span>
              </>
            )}
          </button>
        </div>

        {isAdding && (
          <form
            onSubmit={handleAddSubmit}
            className="mt-6 rounded-xl border border-violet-400/30 bg-[#0A0F20] p-5 sm:p-6"
          >
            <h3 className="font-display text-base font-semibold text-white">
              Add a New Certification
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Saved locally in your browser. You can also edit{' '}
              <code className="font-mono text-violet-300">INITIAL_CERTIFICATIONS</code> in code
              anytime.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cert-title"
                  className="block text-xs font-medium text-slate-300"
                >
                  Certification Name
                </label>
                <input
                  id="cert-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Machine Learning Foundations"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050711] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
                />
              </div>

              <div>
                <label
                  htmlFor="cert-category"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject Area (Optional)
                </label>
                <input
                  id="cert-category"
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="e.g., Artificial Intelligence"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050711] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
                />
              </div>
            </div>

            {errorMessage && (
              <p role="alert" className="mt-3 text-xs text-rose-300">
                {errorMessage}
              </p>
            )}

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                Save Certification
              </button>
            </div>
          </form>
        )}

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {allCertifications.map((cert, index) => (
            <div
              key={cert.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#0A0F20] p-6 transition-colors duration-150 hover:border-violet-400/40"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono tabular-nums text-violet-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{cert.category}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                    {cert.title}
                  </h3>
                </div>
              </div>

              {!cert.isDefault && (
                <button
                  type="button"
                  onClick={() => handleRemoveCustom(cert.id)}
                  aria-label={`Remove ${cert.title}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-rose-400/40 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
