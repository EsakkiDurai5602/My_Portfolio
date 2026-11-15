import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, ArrowRight } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 md:py-32 bg-gradient-to-b from-primary-50/40 via-transparent to-transparent dark:from-primary-950/10 dark:via-transparent dark:to-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
          
          {/* Info Details (Col Span 7) */}
          <motion.div
            className="md:col-span-7 space-y-6 text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-950/30 border border-primary-100 dark:border-primary-900/50">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-bold text-primary-700 dark:text-primary-300 uppercase tracking-wider">
                Actively Seeking Internships & Entry-Level Roles
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight">
              <span className="block text-slate-900 dark:text-white">Esakki Durai</span>
              <span className="block text-primary-600 dark:text-primary-400 text-2xl sm:text-3xl lg:text-4xl mt-4 font-semibold leading-tight">
                Full Stack Software Developer | Java Backend Developer | Spring Boot Developer
              </span>
            </h1>

            <p className="max-w-2xl text-lg sm:text-xl text-slate-655 dark:text-slate-350 leading-relaxed mx-auto md:mx-0">
              BCA student and backend-focused full-stack developer building secure REST APIs, scalable Java applications, database-driven systems, and cloud-ready web products for real-world business needs.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <button
                onClick={() => handleScrollTo('projects')}
                className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white font-bold px-6 py-3.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-base sm:text-lg"
              >
                <span>View Projects</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                onClick={() => handleScrollTo('contact')}
                className="inline-flex items-center justify-center border border-gray-300 hover:border-slate-800 dark:border-slate-700 dark:hover:border-slate-300 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-bold px-6 py-3.5 rounded-lg transition-colors duration-300 bg-white dark:bg-dark-card text-base sm:text-lg"
              >
                Contact Me
              </button>

              <a
                href={`${import.meta.env.BASE_URL}resume/Esakki_Durai_Resume.pdf`}
                download="Esakki_Durai_Resume.pdf"
                className="inline-flex items-center space-x-1.5 text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-400 font-bold px-4 py-3 rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-dark-border bg-transparent transition-all text-base sm:text-lg"
              >
                <FileText className="h-5 w-5" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center md:justify-start space-x-6 pt-4">
              <a
                href="https://github.com/EsakkiDurai5602"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="h-7 w-7" />
              </a>
              <a
                href="https://www.linkedin.com/in/esakki-durai-s"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-7 w-7" />
              </a>
              <a
                href="mailto:esakkidurai5600@gmail.com"
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                aria-label="Email Address"
              >
                <Mail className="h-7 w-7" />
              </a>
            </div>
          </motion.div>

          {/* Profile Image (Col Span 5) */}
          <motion.div
            className="md:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative group max-w-[280px] sm:max-w-[340px]">
              {/* Outer soft glowing rings */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-indigo-600 rounded-full blur-xl opacity-20 group-hover:opacity-35 transition duration-500"></div>
              
              {/* Image Frame */}
              <div className="relative rounded-full p-2.5 bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border shadow-xl">
                <img
                  src={profileImg}
                  alt="Esakki Durai"
                  className="rounded-full w-full aspect-square object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
