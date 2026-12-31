import { motion } from 'framer-motion';
import {
  Download,
  GraduationCap,
  MapPin,
  Briefcase,
  Loader2,
  User,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { BrandMark } from './TechIcons';

const ACCENT_STYLES = {
  blue: 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/20',
  cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/20',
  violet:
    'bg-violet-50 text-violet-600 border-violet-100 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/20',
  emerald:
    'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/20',
};

const About = ({ onDownloadResume, isDownloadingResume }) => {
  const { personal, aboutPillars } = portfolioData;

  return (
    <section
      id="about"
      className="py-20 sm:py-24 relative border-t border-slate-200/70 dark:border-slate-800/70 bg-white/55 dark:bg-[#081022]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow mb-4">
            <User className="h-3.5 w-3.5" />
            About Me
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B132B] dark:text-white tracking-tight">
            Engineering reliable software,{' '}
            <span className="text-gradient-brand">end to end</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Grounded in Java backend fundamentals, AWS cloud deployment, and practical AI integration.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative Card */}
          <motion.div
            className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-9 space-y-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              {personal.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200/70 dark:border-slate-800/80">
              <div className="flex items-start gap-2.5">
                <GraduationCap className="h-4.5 w-4.5 text-blue-600 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Education
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    BCA · Expected 2027
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Briefcase className="h-4.5 w-4.5 text-violet-600 dark:text-violet-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Internship
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    CodingBlocks (MERN)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-cyan-600 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Coimbatore, TN
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isDownloadingResume}
                className="btn-secondary min-h-[44px] px-5 text-sm disabled:opacity-70"
              >
                {isDownloadingResume ? (
                  <Loader2 className="h-4 w-4 animate-spin text-blue-600 dark:text-cyan-400" />
                ) : (
                  <Download className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                )}
                <span>{isDownloadingResume ? 'Preparing PDF...' : 'Download Resume'}</span>
              </button>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Delivered via private S3 presigned URL
              </span>
            </div>
          </motion.div>

          {/* Engineering Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {aboutPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                className="surface-card rounded-2xl p-5 flex items-start gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg"
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div
                  className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border ${
                    ACCENT_STYLES[pillar.accent] || ACCENT_STYLES.blue
                  }`}
                >
                  <BrandMark name={pillar.iconKey} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
