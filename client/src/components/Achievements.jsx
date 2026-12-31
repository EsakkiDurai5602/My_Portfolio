import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Star,
  Trophy,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { BrandMark } from './TechIcons';

const Achievements = () => {
  const { achievements, personal, fallbackRepos } = portfolioData;
  const { leetcode, hackathon, engineeringHighlights } = achievements;

  const [repos, setRepos] = useState(fallbackRepos);
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${personal.githubUsername}/repos?sort=pushed&per_page=10`,
          { headers: { Accept: 'application/vnd.github+json' } }
        );
        if (!res.ok) throw new Error('GitHub rate limit');
        const data = await res.json();
        const filtered = data
          .filter(
            (r) =>
              !r.fork &&
              r.name !== personal.githubUsername &&
              r.name !== 'My_Portfolio'
          )
          .slice(0, 6);
        if (active && filtered.length > 0) {
          setRepos(filtered);
          setUsingFallback(false);
        }
      } catch {
        if (active) {
          setRepos(fallbackRepos);
          setUsingFallback(true);
        }
      } finally {
        if (active) setLoadingRepos(false);
      }
    };
    fetchRepos();
    return () => {
      active = false;
    };
  }, [personal.githubUsername, fallbackRepos]);

  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 relative border-t border-slate-200/70 dark:border-slate-800/70 bg-white/55 dark:bg-[#081022]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow mb-4">
            <Trophy className="h-3.5 w-3.5" />
            Achievements & Activity
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B132B] dark:text-white tracking-tight">
            Problem solving &{' '}
            <span className="text-gradient-brand">engineering milestones</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Verified competitive coding progress, hackathon recognition, and live GitHub repositories.
          </p>
        </motion.div>

        {/* Top Highlight Row: LeetCode + Hackathon */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LeetCode 400+ Card (col 7) */}
          <motion.article
            className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-amber-300/20 dark:bg-amber-500/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-200/90 bg-amber-50 text-amber-600 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300">
                  <BrandMark name="leetcode" className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#0B132B] dark:text-white">
                    LeetCode Problem Solving
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    @{leetcode.username} · Practiced in {leetcode.language}
                  </p>
                </div>
              </div>

              <div className="sm:text-right">
                <p className="font-display font-extrabold text-4xl sm:text-5xl text-gradient-brand leading-none">
                  {leetcode.problemsSolved}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                  Problems Solved
                </p>
              </div>
            </div>

            {/* Core DSA Topics (no fabricated Easy/Medium/Hard counts!) */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Core DSA Topics Practiced
              </p>
              <div className="flex flex-wrap gap-2">
                {leetcode.topics.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-900/75 dark:text-slate-200"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/70 dark:border-slate-800/70">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Difficulty breakdown intentionally omitted to avoid unverified third-party estimates.
              </p>
              <a
                href={leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-2 px-4 text-sm"
              >
                <span>View Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.article>

          {/* Hackathon + Engineering Highlights (col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <motion.article
              className="rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 p-6 sm:p-7 dark:border-amber-400/25 dark:from-amber-950/25 dark:via-[#0F1A2E] dark:to-slate-900/90 shadow-soft space-y-3"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                <Trophy className="h-3.5 w-3.5" />
                {hackathon.badge}
              </span>
              <h3 className="font-display font-extrabold text-xl text-[#0B132B] dark:text-white">
                {hackathon.title}
              </h3>
              <p className="text-xs font-semibold text-blue-700 dark:text-cyan-300">
                Project: {hackathon.project}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {hackathon.description}
              </p>
              <a
                href={hackathon.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-200 pt-1"
              >
                <Github className="h-4 w-4" />
                <span>Inspect Winning Project</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </motion.article>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 flex-1">
              {engineeringHighlights.map((item) => (
                <div
                  key={item.label}
                  className="surface-card rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                  <p className="font-display font-extrabold text-lg text-blue-700 dark:text-cyan-300 whitespace-nowrap">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* GitHub Repositories Activity */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0B132B] dark:text-white flex items-center gap-2.5">
                <Github className="h-6 w-6 text-slate-800 dark:text-white" />
                GitHub Repositories
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {usingFallback
                  ? 'Showing verified repository summary (GitHub public API rate limit reached).'
                  : 'Recent original repositories synced from github.com/EsakkiDurai5602.'}
              </p>
            </div>

            <a
              href={`${personal.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary py-2 px-4 text-sm self-start sm:self-auto"
            >
              <span>@{personal.githubUsername}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {loadingRepos ? (
            <div className="flex items-center justify-center gap-2.5 py-12 text-slate-500 dark:text-slate-400">
              <RefreshCw className="h-5 w-5 animate-spin text-blue-600 dark:text-cyan-400" />
              <span className="text-sm font-medium">Loading GitHub repositories...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 dark:hover:border-cyan-400/35 hover:shadow-soft-lg"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-blue-50 border border-blue-200/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:border-blue-400/25 dark:text-blue-300">
                        {repo.language || 'Source'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                    </div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-[#0B132B] dark:text-white truncate">
                      {repo.name.replace(/[_-]+/g, ' ')}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {repo.description || 'Original software engineering repository.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200/70 dark:border-slate-800/70">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {repo.stargazers_count ?? 0}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" />
                      {repo.forks_count ?? 0}
                    </span>
                    <span className="ml-auto font-mono text-[11px] font-medium text-blue-600 dark:text-cyan-400">
                      Open Repo
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
