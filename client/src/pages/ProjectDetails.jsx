import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Info,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectPreview from '../components/ProjectPreview';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = portfolioData.projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 pt-28 pb-16">
        <div className="surface-card rounded-3xl p-8 sm:p-10 text-center max-w-md space-y-4">
          <h1 className="font-display text-3xl font-extrabold text-[#0B132B] dark:text-white">
            Project Not Found
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            The project you requested does not exist or may have been renamed.
          </p>
          <Link to="/" className="btn-primary inline-flex mt-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-900/85 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Projects</span>
        </button>

        {/* Hero Card */}
        <div className="surface-card rounded-3xl overflow-hidden p-5 sm:p-8 space-y-6">
          <ProjectPreview project={project} tall />

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {project.flagship && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3" />
                  Flagship #{project.flagshipRank}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  project.statusTone === 'emerald'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25'
                    : 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {project.status}
              </span>
              {project.achievementBadge && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300">
                  <Trophy className="h-3.5 w-3.5" />
                  {project.achievementBadge}
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B132B] dark:text-white tracking-tight">
                  {project.name}
                </h1>
                <p className="mt-1.5 text-base font-medium text-blue-700 dark:text-cyan-300">
                  {project.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary py-2.5 px-5 text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Live App</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary py-2.5 px-4 text-sm"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub Repo</span>
                  </a>
                )}
              </div>
            </div>

            {project.statusNote && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-blue-200/80 bg-blue-50/70 p-4 text-sm text-blue-900 dark:border-cyan-400/20 dark:bg-blue-500/10 dark:text-cyan-100">
                <Info className="h-4 w-4 flex-shrink-0 mt-0.5 text-blue-600 dark:text-cyan-300" />
                <span>{project.statusNote}</span>
              </div>
            )}

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200/70 dark:border-slate-800/70">
              {project.description}
            </p>

            {/* Verified Metrics */}
            {project.verifiedMetrics && (
              <div className="space-y-2">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.verifiedMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-slate-200/80 bg-white/80 p-3.5 dark:border-slate-700/70 dark:bg-slate-900/70"
                    >
                      <p className="font-display font-extrabold text-xl text-gradient-brand">
                        {metric.value}
                      </p>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
                {project.metricDisclaimer && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    {project.metricDisclaimer}
                  </p>
                )}
              </div>
            )}

            {/* Tech Stack */}
            <div className="space-y-2.5 pt-1">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200/80 bg-slate-50/90 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Transaction Safety Highlight for Internet Banking */}
        {project.id === 'banking' && (
          <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 to-cyan-50/80 p-6 sm:p-8 dark:border-emerald-500/25 dark:from-emerald-950/30 dark:to-cyan-950/25 space-y-4">
            <h2 className="font-display font-bold text-xl text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="h-6 w-6" />
              ACID Database Consistency & Transaction Safety
            </h2>
            <p className="text-sm sm:text-base text-emerald-950/85 dark:text-slate-200 leading-relaxed">
              Peer-to-peer transfers execute inside Spring&apos;s{' '}
              <code className="rounded bg-white/70 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-900/70">
                @Transactional
              </code>{' '}
              service boundary so debit, credit, and ledger recording succeed together or roll back completely:
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm font-medium text-emerald-900 dark:text-emerald-200">
              {[
                '1. Validate sender balance',
                '2. Debit sender account',
                '3. Credit receiver account',
                '4. Write ledger audit row',
              ].map((step) => (
                <li
                  key={step}
                  className="rounded-xl border border-emerald-200/80 bg-white/80 p-3 dark:border-emerald-500/20 dark:bg-slate-900/60"
                >
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Problem vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="surface-card rounded-3xl p-6 sm:p-7 space-y-3">
            <h2 className="font-display font-bold text-xl text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Problem Statement
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.problemSolved}
            </p>
          </div>

          <div className="surface-card rounded-3xl p-6 sm:p-7 space-y-3">
            <h2 className="font-display font-bold text-xl text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <Cpu className="h-5 w-5" />
              Solution Implemented
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architecture & Features */}
        <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#0B132B] dark:text-white flex items-center gap-2">
              <Wrench className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
              System Architecture
            </h2>
            <p className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 font-mono text-xs sm:text-sm text-slate-700 leading-relaxed dark:border-slate-700/70 dark:bg-slate-900/75 dark:text-slate-200">
              {project.architecture}
            </p>
          </div>

          <div className="space-y-3 border-t border-slate-200/70 dark:border-slate-800/70 pt-6">
            <h2 className="font-display font-bold text-xl text-[#0B132B] dark:text-white">
              Key Implemented Features
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.keyFeatures.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0 mt-1" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.myContribution && (
            <div className="border-t border-slate-200/70 dark:border-slate-800/70 pt-6 space-y-2">
              <h2 className="font-display font-bold text-lg text-[#0B132B] dark:text-white">
                My Contribution
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.myContribution}
              </p>
            </div>
          )}
        </div>

        {/* Honest Implementation Status Breakdown (Flagships) */}
        {project.implementationStatus && (
          <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display font-bold text-xl text-[#0B132B] dark:text-white">
              Honest Implementation & Roadmap Status
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Implemented & Active
                </h3>
                <ul className="space-y-2">
                  {project.implementationStatus.implemented.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                {project.implementationStatus.pendingDeploy && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                      Implemented in Code — Pending Redeploy
                    </h3>
                    <ul className="space-y-2">
                      {project.implementationStatus.pendingDeploy.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                        >
                          <span className="mt-1.5 h-2 w-2 rounded-full bg-amber-500 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.implementationStatus.planned && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
                      Planned / In Development
                    </h3>
                    <ul className="space-y-2">
                      {project.implementationStatus.planned.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                        >
                          <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.implementationStatus.knownLimitations && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Known Limitations
                    </h3>
                    <ul className="space-y-2">
                      {project.implementationStatus.knownLimitations.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                        >
                          <span className="mt-1.5 h-2 w-2 rounded-full bg-slate-400 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Challenges & Lessons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="surface-card rounded-3xl p-6 sm:p-7 space-y-3">
            <h2 className="font-display font-bold text-xl text-amber-700 dark:text-amber-300 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Challenges Overcome
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.challenges}
            </p>
          </div>

          <div className="surface-card rounded-3xl p-6 sm:p-7 space-y-3">
            <h2 className="font-display font-bold text-xl text-blue-700 dark:text-cyan-300 flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Key Takeaways
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.lessonsLearned}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
