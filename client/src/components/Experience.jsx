import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  const { internship } = portfolioData;

  if (!internship) return null;

  return (
    <section id="experience" className="py-16 bg-gray-50 dark:bg-dark-bg/40 border-b border-gray-100 dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white sm:text-5xl">
            Work Experience
          </h2>
          <div className="h-1.5 w-16 bg-primary-600 dark:bg-primary-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-base sm:text-lg text-slate-500 dark:text-slate-400">
            My professional journey in software development.
          </p>
        </div>

        {/* Experience Cards Layout */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="p-6 sm:p-8 bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Header section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-6 border-b border-gray-100 dark:border-dark-border/40">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary-50 dark:bg-primary-950/40 rounded-xl text-primary-600 dark:text-primary-400">
                  <Briefcase className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                    {internship.role}
                  </h3>
                  <p className="text-base sm:text-lg font-bold text-primary-600 dark:text-primary-400 mt-1">
                    {internship.company}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
                <div className="flex items-center space-x-1.5 bg-gray-105 dark:bg-slate-800 px-3 py-1.5 rounded-md">
                  <Calendar className="h-4 w-4" />
                  <span>{internship.period}</span>
                </div>
                <div className="flex items-center space-x-1.5 bg-gray-105 dark:bg-slate-800 px-3 py-1.5 rounded-md">
                  <MapPin className="h-4 w-4" />
                  <span>{internship.location}</span>
                </div>
              </div>
            </div>

            {/* Highlights list */}
            <ul className="space-y-4">
              {internship.highlights.map((highlight, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-start space-x-3 text-slate-655 dark:text-slate-350 text-base sm:text-lg leading-relaxed"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-1" />
                  <span>{highlight}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
