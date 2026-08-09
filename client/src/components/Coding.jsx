import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, ExternalLink, Flame, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Coding = () => {
  const { coding } = portfolioData;

  return (
    <section id="coding" className="py-20 bg-gray-50 dark:bg-dark-bg/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white sm:text-5xl">
            Problem Solving & Coding
          </h2>
          <div className="h-1.5 w-16 bg-primary-600 dark:bg-primary-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-base sm:text-lg text-slate-500 dark:text-slate-400">
            My dedication to mastering Data Structures, Algorithms, and logical analysis.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Stat Card (col 5) */}
          <motion.div
            className="lg:col-span-5 bg-white dark:bg-dark-card border border-gray-155 dark:border-dark-border/60 rounded-2xl p-8 text-center relative overflow-hidden shadow-md"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Background design accents */}
            <div className="absolute -top-10 -right-10 h-32 w-32 bg-primary-500/10 rounded-full blur-xl"></div>
            
            <div className="inline-flex p-4 bg-amber-50 dark:bg-amber-950/30 rounded-full mb-6">
              <Award className="h-14 w-14 text-amber-500" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              {coding.platform} Profile
            </h3>
            
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-2">
              Username: <span className="font-bold text-slate-700 dark:text-slate-200">@{coding.username}</span>
            </p>

            <div className="my-8">
              <span className="block text-7xl font-display font-extrabold text-primary-600 dark:text-primary-400">
                {coding.problemsSolved}
              </span>
              <span className="block text-sm font-bold text-slate-400 dark:text-slate-550 uppercase tracking-widest mt-3">
                Problems Solved
              </span>
            </div>

            <a
              href="https://leetcode.com/u/esakki_durai_/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2.5 w-full justify-center bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold py-3.5 px-4 rounded-lg transition-colors text-base sm:text-lg"
            >
              <span>View LeetCode Profile</span>
              <ExternalLink className="h-5 w-5" />
            </a>
          </motion.div>

          {/* Concepts Section (col 7) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Code2 className="h-7 w-7 text-primary-600 dark:text-primary-400" />
              Algorithmic Foundation
            </h3>
            
            <p className="text-base sm:text-lg text-slate-655 dark:text-slate-400 leading-relaxed">
              I consistently practice solving algorithmic challenges, focusing on time and space complexity optimizations. This practice translates to writing structured, readable, and highly optimized code for complex backend systems.
            </p>

            {/* List of Concepts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coding.skillsHighlighted.map((skill, idx) => (
                <motion.div
                  key={skill}
                  className="flex items-center space-x-3 p-4 rounded-lg bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border/40"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-300">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Additional highlight */}
            <div className="flex items-center space-x-3.5 p-4 rounded-lg bg-primary-50/50 dark:bg-primary-950/20 border border-primary-100/50 dark:border-primary-900/30">
              <Flame className="h-5.5 w-5.5 text-primary-600 dark:text-primary-400 flex-shrink-0 animate-pulse" />
              <p className="text-xs sm:text-sm font-semibold text-primary-800 dark:text-primary-300">
                Regularly practicing problem solving to build analytical skills applicable to software design, API optimization, and database query planning.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Coding;
