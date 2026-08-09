import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, ShieldCheck, Cpu, Code2, AlertTriangle, Lightbulb } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

import ecommerceImg from '../assets/ecommerce_project.jpg';
import bankingImg from '../assets/banking_project.jpg';
import builderImg from '../assets/portfolio_builder.jpg';
import bookstoreImg from '../assets/bookstore_project.jpg';
import campusImg from '../assets/smart_campus.jpg';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find project by ID
  const project = portfolioData.projects.find((p) => p.id === id);

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-dark-bg px-4">
        <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-4">
          Project Not Found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6 text-center max-w-md text-lg">
          The project you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-base"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  const getProjectImage = (projectId) => {
    switch (projectId) {
      case 'edkart':
        return ecommerceImg;
      case 'banking':
        return bankingImg;
      case 'portfolio-gen':
        return builderImg;
      case 'booksky':
        return bookstoreImg;
      case 'smart-campus':
        return campusImg;
      default:
        return null;
    }
  };

  const projectImg = getProjectImage(project.id);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg/20 pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <button
          onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
          className="inline-flex items-center space-x-2 text-base font-bold text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 mb-8 transition-colors group"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Projects</span>
        </button>

        {/* Project Header Card */}
        <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-2xl overflow-hidden shadow-md space-y-6">
          {/* Main Large Banner Image */}
          {projectImg && (
            <div className="w-full h-80 overflow-hidden relative">
              <img
                src={projectImg}
                alt={project.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            </div>
          )}

          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 dark:text-white">
                {project.name}
              </h1>
              
              <div className="flex items-center space-x-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-sm font-bold bg-slate-900 text-white dark:bg-slate-800 dark:hover:bg-slate-700 hover:bg-slate-800 px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <Github className="h-4.5 w-4.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-sm font-bold bg-primary-600 text-white hover:bg-primary-700 px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <ExternalLink className="h-4.5 w-4.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-lg text-slate-650 dark:text-slate-300 leading-relaxed border-t border-gray-100 dark:border-dark-border/40 pt-6">
              {project.description}
            </p>

            {/* Tech Badges */}
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-gray-50 border border-gray-250 text-slate-700 dark:bg-slate-800 dark:border-dark-border dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Specific Transaction Safety Highlight for Internet Banking System */}
        {project.id === 'banking' && (
          <div className="mt-8 p-6 sm:p-8 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border border-emerald-250/50 dark:border-emerald-900/30 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-xl font-display font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              Database Consistency & Transaction Safety
            </h3>
            <div className="text-base text-emerald-900/90 dark:text-slate-300 leading-relaxed space-y-4">
              <p>
                In the Internet Banking project, data consistency during peer-to-peer transfers is enforced using Spring's <strong><code>@Transactional</code></strong> annotation on service-layer methods.
              </p>
              <p>
                This ensures ACID properties (Atomicity, Consistency, Isolation, Durability). The fund transfer method requires multiple database operations:
              </p>
              <ol className="list-decimal list-inside space-y-2 pl-2 font-medium">
                <li>Validate sender's account balance</li>
                <li>Deduct transfer amount from the sender</li>
                <li>Credit transfer amount to the receiver</li>
                <li>Log the transaction ledger entry</li>
              </ol>
              <p className="mt-3 text-sm italic bg-white/70 dark:bg-slate-900/50 p-4 rounded-xl border border-emerald-200/50 dark:border-emerald-900/30">
                <strong>ACID Rollback Trigger:</strong> If a network failure, database timeout, or crash occurs at step 3 or 4, the entire transfer is rolled back. No funds are lost or misplaced, preventing financial discrepancies.
              </p>
            </div>
          </div>
        )}

        {/* Problem vs Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {/* Problem */}
          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
            <h3 className="text-xl font-display font-bold text-rose-700 dark:text-rose-450 flex items-center gap-2">
              <AlertTriangle className="h-6 w-6" />
              The Problem Statement
            </h3>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.problemSolved}
            </p>
          </div>

          {/* Solution */}
          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
            <h3 className="text-xl font-display font-bold text-emerald-700 dark:text-emerald-450 flex items-center gap-2">
              <Cpu className="h-6 w-6" />
              The Solution Implemented
            </h3>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architecture & Features */}
        <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-2xl p-6 sm:p-8 mt-8 space-y-6 shadow-sm">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
              <Code2 className="h-6 w-6 text-primary-600" />
              System Architecture
            </h3>
            <p className="text-base text-slate-650 dark:text-slate-350 leading-relaxed">
              {project.architecture}
            </p>
          </div>

          <div className="border-t border-gray-100 dark:border-dark-border/40 pt-6">
            <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Key Features & Implementations
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.keyFeatures.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start space-x-2.5 text-base text-slate-650 dark:text-slate-400 leading-relaxed"
                >
                  <span className="h-2 w-2 rounded-full bg-primary-500 flex-shrink-0 mt-2"></span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Challenges & Lessons Learned */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {/* Challenges */}
          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
            <h3 className="text-xl font-display font-bold text-amber-700 dark:text-amber-455 flex items-center gap-2">
              <AlertTriangle className="h-6 w-6" />
              Key Challenges Overcome
            </h3>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.challenges}
            </p>
          </div>

          {/* Lessons Learned */}
          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
            <h3 className="text-xl font-display font-bold text-primary-700 dark:text-primary-400 flex items-center gap-2">
              <Lightbulb className="h-6 w-6" />
              What I Learned
            </h3>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.lessonsLearned}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectDetails;
