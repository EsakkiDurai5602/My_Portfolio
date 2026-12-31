import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { getCategoryMeta, getSkillIcon } from './TechIcons';

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 relative border-t border-slate-200/70 dark:border-slate-800/70"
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
            <Cpu className="h-3.5 w-3.5" />
            Technical Skills
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B132B] dark:text-white tracking-tight">
            Tools & technologies I{' '}
            <span className="text-gradient-brand">build with</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Organized across backend engineering, web & mobile, databases, AWS cloud, AI/MCP integration, and developer tooling.
          </p>
        </motion.div>

        {/* Responsive Categorized Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, idx) => {
            const { icon: CategoryIcon, iconBg } = getCategoryMeta(group.category);
            // Give Cloud & DevOps extra span on large screens for balanced rows (7 categories -> 1+1+1, 2+1, 1+1...)
            const isWide = group.category === 'Cloud and DevOps';

            return (
              <motion.div
                key={group.category}
                className={`surface-card rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-soft-lg ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
              >
                <div className="flex items-start gap-3.5 mb-5">
                  <div
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border ${iconBg}`}
                  >
                    <CategoryIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0B132B] dark:text-white leading-snug">
                      {group.category}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs sm:text-[13px] font-medium text-slate-700 transition-all duration-150 hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-700 dark:border-slate-700/70 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
                    >
                      <span className="text-blue-600/85 dark:text-cyan-400/85 flex-shrink-0">
                        {getSkillIcon(skill)}
                      </span>
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
