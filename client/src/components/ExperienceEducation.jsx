import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const CERT_ACCENTS = {
  amber:
    'bg-amber-50 text-amber-600 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25',
  blue: 'bg-blue-50 text-blue-600 border-blue-200/80 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25',
  cyan: 'bg-cyan-50 text-cyan-600 border-cyan-200/80 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/25',
  violet:
    'bg-violet-50 text-violet-600 border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/25',
  emerald:
    'bg-emerald-50 text-emerald-600 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25',
};

const ExperienceEducation = () => {
  const { experience, education, certifications } = portfolioData;

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 relative border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow mb-4">
            <GraduationCap className="h-3.5 w-3.5" />
            Experience & Education
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B132B] dark:text-white tracking-tight">
            Internship, academics &{' '}
            <span className="text-gradient-brand">certifications</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Verified hands-on experience, academic foundation, and industry credentials.
          </p>
        </motion.div>

        {/* Two-Column Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Internship Experience (col 5) */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0B132B] dark:text-white flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 border border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/25">
                <Briefcase className="h-4.5 w-4.5" />
              </span>
              Internship Experience
            </h3>

            {experience.map((item) => (
              <motion.article
                key={`${item.company}-${item.role}`}
                className="surface-card rounded-3xl p-6 space-y-5"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
              >
                <div className="space-y-2 pb-4 border-b border-slate-200/70 dark:border-slate-800/70">
                  <span className="inline-flex rounded-full bg-violet-50 border border-violet-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-500/15 dark:border-violet-400/25 dark:text-violet-300">
                    {item.type}
                  </span>
                  <h4 className="font-display font-bold text-xl text-[#0B132B] dark:text-white">
                    {item.role}
                  </h4>
                  <p className="text-sm font-semibold text-blue-700 dark:text-cyan-300">
                    {item.company}
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {item.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Education Timeline (col 7) */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0B132B] dark:text-white flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-200/80 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25">
                <GraduationCap className="h-4.5 w-4.5" />
              </span>
              Education Timeline
            </h3>

            <div className="relative space-y-4 pl-6 before:absolute before:left-[9px] before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-cyan-400 before:to-violet-400/40">
              {education.map((edu, idx) => (
                <motion.article
                  key={edu.degree}
                  className="relative surface-card rounded-3xl p-5 sm:p-6 space-y-2.5"
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <span
                    className={`absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full ring-4 ring-[#F7FAFF] dark:ring-[#060B18] ${
                      idx === 0
                        ? 'bg-gradient-to-br from-blue-600 to-cyan-400'
                        : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:border-blue-400/25 dark:text-blue-300">
                      {edu.period}
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {edu.grade}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-lg sm:text-xl text-[#0B132B] dark:text-white">
                    {edu.degree}
                  </h4>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <span className="font-semibold">{edu.institution}</span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {edu.location}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200/70 dark:border-slate-800/70">
                    {edu.details}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Strip (balanced 5 cards: 3 + 2 centered on lg) */}
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0B132B] dark:text-white flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25">
                <Award className="h-4.5 w-4.5" />
              </span>
              Certifications ({certifications.length})
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Verified credentials listed on my latest resume.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert.title}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <div className="space-y-3">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                      CERT_ACCENTS[cert.accent] || CERT_ACCENTS.blue
                    }`}
                  >
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#0B132B] dark:text-white leading-snug">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200/70 dark:border-slate-800/70">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{cert.date}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;
