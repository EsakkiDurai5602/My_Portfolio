import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Server, Layout, Database, Cloud, Wrench, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const { skills } = portfolioData;

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Programming Languages':
        return <Terminal className="h-6 w-6 text-indigo-500" />;
      case 'Backend Development':
        return <Server className="h-6 w-6 text-indigo-500" />;
      case 'Frontend Development':
        return <Layout className="h-6 w-6 text-indigo-500" />;
      case 'Database Systems':
        return <Database className="h-6 w-6 text-indigo-500" />;
      case 'Cloud & DevOps':
        return <Cloud className="h-6 w-6 text-indigo-500" />;
      case 'Tools & IDEs':
        return <Wrench className="h-6 w-6 text-indigo-500" />;
      case 'Core CS Concepts':
        return <BookOpen className="h-6 w-6 text-indigo-500" />;
      default:
        return <Terminal className="h-6 w-6 text-indigo-500" />;
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-dark-bg/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white sm:text-5xl">
            Technical Skills
          </h2>
          <div className="h-1.5 w-16 bg-primary-600 dark:bg-primary-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-base sm:text-lg text-slate-500 dark:text-slate-400">
            A comprehensive overview of the programming languages, backend frameworks, databases, and development tools I use.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((categoryObj, idx) => (
            <motion.div
              key={categoryObj.category}
              className="p-6 rounded-xl bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <div>
                {/* Header info */}
                <div className="flex items-center space-x-3.5 mb-5">
                  <div className="p-2.5 bg-primary-50 dark:bg-primary-950/40 rounded-lg">
                    {getCategoryIcon(categoryObj.category)}
                  </div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
                    {categoryObj.category}
                  </h3>
                </div>

                {/* Badges list */}
                <div className="flex flex-wrap gap-2.5">
                  {categoryObj.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gray-50 hover:bg-gray-100 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 border border-gray-200 dark:border-dark-border transition-colors duration-150"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
