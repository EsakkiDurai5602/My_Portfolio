import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Loader2,
  MapPin,
  Trophy,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { BrandMark } from './TechIcons';
import profileWebp from '../assets/profile.webp';

const Hero = ({ onDownloadResume, isDownloadingResume }) => {
  const { personal, achievements } = portfolioData;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-1rem)] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            className="lg:col-span-7 text-center lg:text-left space-y-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {/* Availability & Location Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur-md dark:border-cyan-400/25 dark:bg-slate-900/75 dark:text-cyan-300">
                <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{personal.seekingText}</span>
              </span>

              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-blue-500 dark:text-cyan-400" />
                Coimbatore, India
              </span>
            </div>

            {/* Primary Heading */}
            <div className="space-y-3">
              <h1 className="font-display font-extrabold tracking-tight text-[#0B132B] dark:text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
                Hi, I'm{' '}
                <span className="text-gradient-brand">{personal.name}</span>
              </h1>
              <p className="font-display font-bold text-xl sm:text-2xl lg:text-[26px] text-slate-800 dark:text-slate-100 leading-snug">
                {personal.role}
              </p>
              <p className="font-mono text-xs sm:text-sm font-medium text-blue-700 dark:text-cyan-300 tracking-tight">
                {personal.titleLine}
              </p>
            </div>

            {/* Short Introduction */}
            <p className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {personal.heroSummary}
            </p>

            {/* Technology Highlight Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {personal.highlights.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/80 dark:text-slate-200"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                    aria-hidden="true"
                  />
                  {tech}
                </span>
              ))}
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-primary min-h-[48px] px-6"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isDownloadingResume}
                className="btn-secondary min-h-[48px] px-5 disabled:opacity-70"
              >
                {isDownloadingResume ? (
                  <Loader2 className="h-4 w-4 animate-spin text-blue-600 dark:text-cyan-400" />
                ) : (
                  <Download className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                )}
                <span>{isDownloadingResume ? 'Preparing PDF...' : 'Download Resume'}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-xl font-semibold text-sm sm:text-base text-slate-700 hover:text-blue-700 hover:bg-blue-50/80 dark:text-slate-200 dark:hover:text-cyan-300 dark:hover:bg-slate-800/70 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Links + Verified LeetCode Chip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-600 hover:border-slate-400 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white transition-all shadow-sm"
              >
                <Github className="h-5 w-5" />
              </a>

              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-600 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400 transition-all shadow-sm"
              >
                <Linkedin className="h-5 w-5" />
              </a>

              <a
                href={personal.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile (esakki_durai_)"
                className="inline-flex items-center gap-2 h-10 px-3.5 rounded-xl border border-amber-200/90 bg-amber-50/90 text-amber-800 hover:border-amber-400 hover:bg-amber-100/80 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20 text-xs sm:text-sm font-semibold transition-all shadow-sm"
              >
                <BrandMark name="leetcode" className="w-4 h-4" />
                <span>{achievements.leetcode.problemsSolved} LeetCode Solved</span>
              </a>

              <span className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-emerald-200/90 bg-emerald-50/85 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300 text-xs sm:text-sm font-semibold shadow-sm">
                <Trophy className="h-3.5 w-3.5" />
                <span>CODE GENESIS Winner</span>
              </span>
            </div>
          </motion.div>

          {/* Right Portrait Column — Floating icons strictly OUTSIDE photo frame */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative flex items-center justify-center w-[290px] h-[290px] sm:w-[370px] sm:h-[370px] lg:w-[410px] lg:h-[410px]">
              {/* Soft Ambient Aura Ring */}
              <div
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500/25 via-cyan-400/20 to-violet-500/25 dark:from-blue-500/30 dark:via-cyan-400/20 dark:to-violet-500/30 blur-2xl"
                aria-hidden="true"
              />

              {/* Subtle Orbit Ring */}
              <div
                className="absolute inset-0 rounded-full border border-dashed border-blue-300/60 dark:border-cyan-400/25"
                aria-hidden="true"
              />

              {/* Actual Profile Photograph Frame (centered, natural 1:1 crop protecting face) */}
              <div className="relative z-10 w-[230px] h-[230px] sm:w-[292px] sm:h-[292px] lg:w-[316px] lg:h-[316px] rounded-full p-1.5 bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-600 shadow-2xl shadow-blue-500/20 dark:shadow-cyan-950/50">
                <div className="w-full h-full rounded-full p-1.5 bg-white dark:bg-[#0B1426]">
                  <img
                    src={profileWebp}
                    alt="Portrait of Esakki Durai, Backend-Focused Full Stack Developer"
                    width="316"
                    height="316"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full rounded-full object-cover object-[50%_28%]"
                  />
                </div>
              </div>

              {/* Floating Tech Badges positioned outside the orbit perimeter */}
              <div
                className="hidden sm:flex items-center gap-1.5 absolute -top-1 left-6 z-20 px-3 py-1.5 rounded-2xl glass-pill shadow-soft text-xs font-semibold text-blue-700 dark:text-blue-300 animate-float-slow"
                aria-hidden="true"
              >
                <BrandMark name="java" className="w-4 h-4" />
                <span>Java 21</span>
              </div>

              <div
                className="hidden sm:flex items-center gap-1.5 absolute top-8 -right-2 z-20 px-3 py-1.5 rounded-2xl glass-pill shadow-soft text-xs font-semibold text-emerald-700 dark:text-emerald-300 animate-float-med"
                aria-hidden="true"
              >
                <BrandMark name="spring" className="w-4 h-4" />
                <span>Spring Boot</span>
              </div>

              <div
                className="hidden sm:flex items-center gap-1.5 absolute bottom-10 -left-4 z-20 px-3 py-1.5 rounded-2xl glass-pill shadow-soft text-xs font-semibold text-amber-700 dark:text-amber-300 animate-float-med"
                aria-hidden="true"
              >
                <BrandMark name="aws" className="w-4 h-4" />
                <span>AWS</span>
              </div>

              <div
                className="hidden sm:flex items-center gap-1.5 absolute -bottom-1 right-6 z-20 px-3 py-1.5 rounded-2xl glass-pill shadow-soft text-xs font-semibold text-cyan-700 dark:text-cyan-300 animate-float-slow"
                aria-hidden="true"
              >
                <BrandMark name="docker" className="w-4 h-4" />
                <span>Docker</span>
              </div>

              <div
                className="hidden sm:flex items-center gap-1.5 absolute top-1/2 -translate-y-1/2 -right-6 z-20 px-2.5 py-1.5 rounded-2xl glass-pill shadow-soft text-xs font-semibold text-violet-700 dark:text-violet-300 animate-float-slow"
                aria-hidden="true"
              >
                <BrandMark name="gemini" className="w-4 h-4" />
                <span>AI</span>
              </div>

              <div
                className="hidden sm:flex items-center gap-1.5 absolute top-1/3 -left-6 z-20 px-2.5 py-1.5 rounded-2xl glass-pill shadow-soft text-xs font-semibold text-sky-700 dark:text-sky-300 animate-float-med"
                aria-hidden="true"
              >
                <BrandMark name="react" className="w-4 h-4" />
                <span>React</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Key Snapshot Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-14 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {[
            { value: '2 Live', label: 'Flagship Platforms', sub: 'PlaceTrack & EdKart' },
            { value: '8', label: 'Verified Projects', sub: 'Original GitHub Repos' },
            { value: '400+', label: 'LeetCode Solved', sub: 'Java · DSA Focus' },
            { value: '5', label: 'Certifications', sub: 'AWS, Java, DSA & SQL' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="surface-card rounded-2xl p-4 sm:p-5 text-center sm:text-left transition-transform duration-200 hover:-translate-y-0.5"
            >
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-gradient-brand leading-none">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                {stat.label}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
