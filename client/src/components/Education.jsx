import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  const { education, currentlyLearning } = portfolioData;

  return (
    <section id="education" className="py-20 bg-white dark:bg-dark-bg border-y border-gray-100 dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white sm:text-5xl">
            Education & Learning
          </h2>
          <div className="h-1.5 w-16 bg-primary-600 dark:bg-primary-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-base sm:text-lg text-slate-500 dark:text-slate-400">
            My formal education timeline alongside technologies I am actively studying and mastering.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Education Timeline (col 7) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="h-7 w-7 text-primary-600 dark:text-primary-400" />
              Academic Path
            </h3>

            <div className="relative border-l border-gray-200 dark:border-dark-border pl-6 ml-2 space-y-8">
              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  className="relative"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Timeline node */}
                  <span className="absolute -left-[31px] top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary-600 ring-4 ring-white dark:ring-dark-bg"></span>

                  <div className="p-6 bg-gray-50 dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-xl space-y-3.5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <span className="px-3 py-1 rounded text-xs sm:text-sm font-bold bg-primary-50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-400">
                        {edu.status}
                      </span>
                      <div className="flex items-center space-x-1.5 text-xs sm:text-sm text-slate-400 dark:text-slate-505 font-medium">
                        <Calendar className="h-4 w-4" />
                        <span>{edu.grade}</span>
                      </div>
                    </div>

                    <h4 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h4>

                    <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">
                      <div className="flex items-center space-x-1.5">
                        <BookOpen className="h-4.5 w-4.5 text-slate-400" />
                        <span>{edu.institution}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="h-4.5 w-4.5 text-slate-400" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    <p className="text-base text-slate-655 dark:text-slate-400 leading-relaxed border-t border-gray-200/60 dark:border-dark-border/40 pt-3.5 mt-3">
                      {edu.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Currently Learning / Skills Strengthening (col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-amber-500" />
              Focus Areas & Strengthening
            </h3>

            <div className="p-6 bg-gray-50 dark:bg-dark-card border border-gray-155 dark:border-dark-border/60 rounded-xl space-y-4 shadow-sm">
              <p className="text-base text-slate-550 dark:text-slate-400 leading-relaxed">
                To bridge the gap between academic theory and industry practices, I am actively dedicated to strengthening my capability in:
              </p>

              <ul className="space-y-3">
                {currentlyLearning.map((item, idx) => (
                  <motion.li
                    key={item}
                    className="flex items-center space-x-3 text-base sm:text-lg text-slate-700 dark:text-slate-300"
                    initial={{ opacity: 0, y: 5 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                  >
                    <span className="h-2 w-2 rounded-full bg-primary-500 flex-shrink-0"></span>
                    <span className="font-semibold">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
