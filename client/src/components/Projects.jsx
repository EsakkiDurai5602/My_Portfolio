import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Github,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { portfolioData, PROJECT_FILTERS } from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';

const statusClass = (tone) => {
  if (tone === 'emerald') {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200/90 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25';
  }
  return 'bg-blue-50 text-blue-700 border-blue-200/90 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25';
};

const FlagshipCard = ({ project, reversed = false }) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5 }}
    className="group surface-card rounded-3xl p-5 sm:p-7 lg:p-8 border border-blue-200/70 dark:border-cyan-400/20 shadow-soft-lg transition-all duration-300 hover:-translate-y-1"
  >
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center ${
        reversed ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      {/* Visual Preview Column */}
      <div className="lg:col-span-6">
        <Link to={`/project/${project.id}`} className="block" aria-label={`Inspect ${project.name}`}>
          <ProjectPreview project={project} tall />
        </Link>
      </div>

      {/* Editorial Content Column */}
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
            <Sparkles className="h-3 w-3" />
            Flagship #{project.flagshipRank}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusClass(
              project.statusTone
            )}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {project.status}
          </span>
        </div>

        <div>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B132B] dark:text-white leading-tight">
            <Link
              to={`/project/${project.id}`}
              className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm font-medium text-blue-700 dark:text-cyan-300">
            {project.subtitle}
          </p>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Verified Key Metrics */}
        {project.verifiedMetrics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {project.verifiedMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 dark:border-slate-700/70 dark:bg-slate-900/70"
              >
                <p className="font-display font-bold text-sm text-[#0B132B] dark:text-white">
                  {m.value}
                </p>
                <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 8).map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-200"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 8 && (
            <span className="rounded-lg bg-blue-50 border border-blue-200/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:border-blue-400/25 dark:text-blue-300">
              +{project.technologies.length - 8} more
            </span>
          )}
        </div>

        {/* Actions — Strict Verified URL Policy */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-200/70 dark:border-slate-800/70">
          <Link to={`/project/${project.id}`} className="btn-primary py-2.5 px-5 text-sm">
            <span>View Case Study</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary py-2.5 px-4 text-sm"
            >
              <ExternalLink className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
              <span>Live Demo</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500 transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </div>
  </motion.article>
);

const StandardProjectCard = ({ project }) => (
  <motion.article
    layout
    initial={{ opacity: 0, scale: 0.97 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.97 }}
    transition={{ duration: 0.25 }}
    className="group surface-card rounded-3xl p-4 sm:p-5 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg"
  >
    <Link to={`/project/${project.id}`} className="block" aria-label={`View details for ${project.name}`}>
      <ProjectPreview project={project} />
    </Link>

    <div className="flex flex-col flex-1 pt-4 space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusClass(
            project.statusTone
          )}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {project.status}
        </span>

        {project.achievementBadge && (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300">
            <Trophy className="h-3 w-3" />
            Hackathon Winner
          </span>
        )}
      </div>

      <div>
        <h3 className="font-display font-bold text-lg sm:text-xl text-[#0B132B] dark:text-white leading-snug">
          <Link
            to={`/project/${project.id}`}
            className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
          >
            {project.name}
          </Link>
        </h3>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
          {project.subtitle}
        </p>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
        {project.shortDescription}
      </p>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-slate-200/80 bg-slate-50/90 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-200"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 5 && (
          <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
            +{project.technologies.length - 5}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 pt-3 mt-auto border-t border-slate-200/70 dark:border-slate-800/70">
        <Link
          to={`/project/${project.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors"
        >
          <span>Details</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </div>
  </motion.article>
);

const Projects = () => {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All Projects');

  // Only show filters that actually have matching projects
  const availableFilters = useMemo(() => {
    return PROJECT_FILTERS.filter((category) => {
      if (category === 'All Projects') return true;
      return projects.some((p) => p.categories.includes(category));
    });
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return projects;
    return projects.filter((p) => p.categories.includes(selectedCategory));
  }, [projects, selectedCategory]);

  const flagships = useMemo(
    () =>
      filteredProjects
        .filter((p) => p.flagship)
        .sort((a, b) => (a.flagshipRank || 99) - (b.flagshipRank || 99)),
    [filteredProjects]
  );
  const others = useMemo(() => filteredProjects.filter((p) => !p.flagship), [filteredProjects]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 relative border-t border-slate-200/70 dark:border-slate-800/70 bg-white/55 dark:bg-[#081022]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow mb-4">
            <FolderGit2 className="h-3.5 w-3.5" />
            Project Showcase
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B132B] dark:text-white tracking-tight">
            All <span className="text-gradient-brand">{projects.length} verified projects</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Led by flagship platforms <strong>PlaceTrack</strong> and <strong>EdKart</strong>, plus every original full-stack, backend, hackathon, and frontend project from my GitHub.
          </p>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {availableFilters.map((filter) => {
            const count =
              filter === 'All Projects'
                ? projects.length
                : projects.filter((p) => p.categories.includes(filter)).length;
            const active = selectedCategory === filter;

            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(filter)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent shadow-md shadow-blue-500/20'
                    : 'bg-white/90 text-slate-700 border-slate-200 hover:border-blue-300 hover:text-blue-700 dark:bg-slate-900/80 dark:text-slate-300 dark:border-slate-700/80 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Flagship Projects Showcase */}
        {flagships.length > 0 && (
          <div className="space-y-8 mb-12">
            {flagships.map((project, idx) => (
              <FlagshipCard key={project.id} project={project} reversed={idx % 2 === 1} />
            ))}
          </div>
        )}

        {/* Remaining / Filtered Project Cards Grid */}
        {others.length > 0 && (
          <>
            {flagships.length > 0 && (
              <div className="flex items-center gap-4 mb-7">
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  More Verified Projects ({others.length})
                </span>
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {others.map((project) => (
                  <StandardProjectCard key={project.id} project={project} />
                ))}
              </AnimatePresence>
            </div>
          </>
        )}

        {filteredProjects.length === 0 && (
          <div className="surface-card rounded-2xl p-10 text-center">
            <p className="text-slate-600 dark:text-slate-300 font-medium">
              No projects matched this filter.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All Projects')}
              className="btn-secondary mt-4 text-sm"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
