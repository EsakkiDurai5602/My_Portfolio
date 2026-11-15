import React from 'react';
import { motion } from 'framer-motion';
import { User, Code2, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  const { name, location, about } = portfolioData.personal;

  const quickStats = [
    {
      icon: <GraduationCap className="h-6 w-6 text-indigo-500" />,
      label: 'Education',
      value: 'Bachelor of Computer Applications (BCA)'
    },
    {
      icon: <MapPin className="h-6 w-6 text-indigo-500" />,
      label: 'Location',
      value: location
    },
    {
      icon: <Code2 className="h-6 w-6 text-indigo-500" />,
      label: 'Goal',
      value: 'Entry-Level Developer'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-bg border-y border-gray-100 dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white sm:text-5xl">
            About Me
          </h2>
          <div className="h-1.5 w-16 bg-primary-600 dark:bg-primary-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-base sm:text-lg text-slate-500 dark:text-slate-400">
            A glance at my academic background, technical focus, and aspirations.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Quick stats on the left (col 5) */}
          <div className="lg:col-span-5 space-y-6">
            {quickStats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="flex items-center space-x-4 p-5 rounded-xl bg-gray-50 dark:bg-dark-card border border-gray-100 dark:border-dark-border/60 hover:shadow-md transition-shadow"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-100 dark:border-dark-border">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-200 mt-1">
                    {stat.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Description on the right (col 7) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Who is {name}?
            </h3>
            
            <div className="space-y-4 text-slate-655 dark:text-slate-350 leading-relaxed text-base sm:text-lg">
              <p>{about}</p>
              <p>
                I am currently strengthening my backend engineering foundation through practical implementation of <strong>Spring Boot</strong>, <strong>Spring Security</strong>, <strong>REST APIs</strong>, and database transaction safety patterns such as <code>@Transactional</code>, while also building full-stack features with React.js and cloud deployment practices using AWS EC2 and Docker.
              </p>
              <p>
                I actively solve Data Structures and Algorithms problems on LeetCode in Java, with a focus on arrays, strings, recursion, binary search, stacks, trees, and dynamic programming to improve my analytical thinking and coding fluency for real-world software engineering roles.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <span className="px-3.5 py-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-sm font-semibold text-slate-650 dark:text-slate-300">
                Backend Focused
              </span>
              <span className="px-3.5 py-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-sm font-semibold text-slate-650 dark:text-slate-300">
                RESTful API Design
              </span>
              <span className="px-3.5 py-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-sm font-semibold text-slate-650 dark:text-slate-300">
                OOP Principles
              </span>
              <span className="px-3.5 py-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-sm font-semibold text-slate-650 dark:text-slate-300">
                DSA Practice
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
