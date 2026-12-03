import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, FolderGit2, Info, Linkedin, Mail, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [githubNotice, setGithubNotice] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard is unavailable
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const handleComposeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const bodyText = senderName.trim()
      ? `Hi Varsha,\n\n${message.trim()}\n\nBest regards,\n${senderName.trim()}`
      : `Hi Varsha,\n\n${message.trim()}`;
    const mailBody = encodeURIComponent(bodyText);

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-300">Get in Touch</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Contact
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Feel free to reach out via email or connect on LinkedIn for academic collaborations,
            internships, or developer projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct contact channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email card */}
            <div className="rounded-xl border border-white/10 bg-[#0A0F20] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="mt-1 block truncate font-medium text-white transition-colors hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-sm"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#111833] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn card */}
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0A0F20] p-5 transition-colors duration-150 hover:border-violet-400/40 hover:bg-[#0E152C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">LinkedIn</p>
                  <p className="mt-1 truncate font-medium text-white group-hover:text-violet-200">
                    varsha-kr-3a8898412
                  </p>
                </div>
              </div>
              <ExternalLink
                className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-violet-300"
                aria-hidden="true"
              />
            </a>

            {/* GitHub placeholder card */}
            {CONTACT_INFO.githubUrl ? (
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0A0F20] p-5 transition-colors duration-150 hover:border-violet-400/40 hover:bg-[#0E152C]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                    <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">GitHub</p>
                    <p className="mt-1 truncate font-medium text-white">GitHub Profile</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>
            ) : (
              <div className="rounded-xl border border-white/10 bg-[#0A0F20] p-5">
                <button
                  type="button"
                  onClick={() => setGithubNotice((prev) => !prev)}
                  className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#111833] text-slate-300">
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">GitHub</p>
                      <p className="mt-1 truncate font-medium text-slate-200">
                        Profile link placeholder (coming soon)
                      </p>
                    </div>
                  </div>
                  <Info className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
                {githubNotice && (
                  <p role="status" className="mt-3 text-xs text-violet-200">
                    GitHub profile URL will be added once the profile link is provided.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Direct Email Composer */}
          <form
            onSubmit={handleComposeSubmit}
            className="rounded-2xl border border-white/10 bg-[#0A0F20] p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-semibold text-white">Send an Email</h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Compose a message below to open your email client addressed directly to{' '}
              <span className="text-slate-200">{CONTACT_INFO.email}</span>.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050711] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Project Collaboration"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050711] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050711] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-xs font-medium text-violet-300 hover:text-violet-200 underline underline-offset-4"
              >
                Or open default email app directly
              </a>

              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
