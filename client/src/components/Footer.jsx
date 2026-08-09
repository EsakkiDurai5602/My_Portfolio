import React from 'react';
import { Mail, FileText, Github, Linkedin, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const { name, email, githubUrl, linkedinUrl } = portfolioData.personal;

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
    <footer className="bg-slate-900 text-slate-300 dark:bg-slate-950">
      
      {/* Recruiter-Friendly Call To Action (Top Half) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="bg-gradient-to-r from-primary-900 to-indigo-900 dark:from-primary-950 dark:to-indigo-950 rounded-2xl p-8 sm:p-12 border border-primary-800/40 text-center relative overflow-hidden shadow-xl">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-white/5 rounded-full blur-2xl"></div>
          
          <div className="relative space-y-6 max-w-3xl mx-auto">
            <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
              Looking for a Java Backend or Full-Stack Developer Opportunity?
            </h3>
            
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Feel free to connect with me for internships, entry-level software development opportunities, and collaborative projects. I am ready to relocate or work remotely.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => handleScrollTo('contact')}
                className="inline-flex items-center justify-center bg-white hover:bg-slate-100 text-slate-900 font-bold px-7 py-3.5 rounded-lg shadow transition-colors text-base sm:text-lg"
              >
                Contact Me
              </button>

              <a
                href={`${import.meta.env.BASE_URL}resume/Esakki_Durai_Resume.pdf`}
                download="Esakki_Durai_Resume.pdf"
                className="inline-flex items-center space-x-2 border border-slate-400 hover:border-white hover:text-white text-slate-200 font-bold px-7 py-3.5 rounded-lg transition-colors text-base sm:text-lg"
              >
                <FileText className="h-5 w-5" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Navigation & Copyrights (Bottom Half) */}
        <div className="mt-16 pt-8 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-6 text-base">
          
          {/* Left: Branding & Copyright */}
          <div className="text-center md:text-left">
            <p className="font-bold text-white text-lg">
              {name}
            </p>
            <p className="text-sm text-slate-500 mt-1.5">
              &copy; {new Date().getFullYear()} Esakki Durai. All rights reserved.
            </p>
          </div>

          {/* Center: Social links shortcut */}
          <div className="flex items-center space-x-6">
            <a
              href={`mailto:${email}`}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
          </div>

          {/* Right: Scroll to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-2 p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-sm font-bold"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4.5 w-4.5" />
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
