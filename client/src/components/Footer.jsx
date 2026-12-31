import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Download, Github, Linkedin, Loader2, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { BrandMark } from './TechIcons';

const FOOTER_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
];

const Footer = ({ onDownloadResume, isDownloadingResume }) => {
  const { name, role, email, githubUrl, linkedinUrl, leetcodeUrl } = portfolioData.personal;
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0B132B] text-slate-300 dark:bg-[#040812] border-t border-slate-800/80 overflow-hidden">
      {/* Subtle top glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[200px] rounded-full bg-gradient-to-r from-blue-600/20 via-cyan-500/15 to-violet-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 space-y-12">
        {/* Recruiter CTA Banner */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-blue-600/20 via-indigo-600/15 to-violet-600/20 p-7 sm:p-10 text-center space-y-5 backdrop-blur-sm">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight max-w-2xl mx-auto">
            Looking for a Java Backend or Full Stack Developer?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Let&apos;s discuss entry-level software engineering roles, backend API development, AWS serverless projects, or collaborations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm sm:text-base font-bold text-[#0B132B] hover:bg-blue-50 transition-colors shadow-lg"
            >
              <Mail className="h-4 w-4" />
              <span>Get in Touch</span>
            </button>
            <button
              type="button"
              onClick={onDownloadResume}
              disabled={isDownloadingResume}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-colors disabled:opacity-70"
            >
              {isDownloadingResume ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              <span>{isDownloadingResume ? 'Preparing PDF...' : 'Download Resume'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Navigation Grid */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10">
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-lg text-white">{name}</p>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{role}</p>
            <p className="text-xs text-slate-500 mt-2">
              &copy; {new Date().getFullYear()} {name}. Built with React, Vite, Tailwind & AWS Serverless.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-4 gap-y-2 text-sm whitespace-nowrap">
            {FOOTER_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="text-slate-400 hover:text-cyan-300 transition-colors font-medium"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white transition-colors"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:border-blue-400/50 hover:text-blue-300 transition-colors"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:border-amber-400/50 hover:text-amber-300 transition-colors"
            >
              <BrandMark name="leetcode" className="w-4.5 h-4.5" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="ml-1 inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
              <span className="hidden sm:inline">Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
