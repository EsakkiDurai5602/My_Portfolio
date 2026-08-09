import React from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, ArrowRight, ShoppingBag, CreditCard, FileText, BookOpen, ClipboardList } from 'lucide-react';
import ecommerceImg from '../assets/ecommerce_project.jpg';
import bankingImg from '../assets/banking_project.jpg';
import builderImg from '../assets/portfolio_builder.jpg';
import bookstoreImg from '../assets/bookstore_project.jpg';
import campusImg from '../assets/smart_campus.jpg';

const ProjectCard = ({ project }) => {
  const { id, name, shortDescription, technologies, githubUrl, liveUrl } = project;

  const getProjectIcon = (projectId) => {
    switch (projectId) {
      case 'edkart':
        return <ShoppingBag className="h-6 w-6 text-primary-600 dark:text-primary-400" />;
      case 'banking':
        return <CreditCard className="h-6 w-6 text-primary-600 dark:text-primary-400" />;
      case 'portfolio-gen':
        return <FileText className="h-6 w-6 text-primary-600 dark:text-primary-400" />;
      case 'booksky':
        return <BookOpen className="h-6 w-6 text-primary-600 dark:text-primary-400" />;
      case 'smart-campus':
        return <ClipboardList className="h-6 w-6 text-primary-600 dark:text-primary-400" />;
      default:
        return <BookOpen className="h-6 w-6 text-primary-600 dark:text-primary-400" />;
    }
  };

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

  const projectImg = getProjectImage(id);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      
      {/* Project Banner Image */}
      {projectImg ? (
        <div className="h-48 w-full overflow-hidden border-b border-gray-150 dark:border-dark-border/40 relative group">
          <img
            src={projectImg}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Icon Overlay on Image */}
          <div className="absolute bottom-3 left-3 p-2.5 bg-white/95 dark:bg-dark-card/95 rounded-lg shadow-md border border-gray-100 dark:border-dark-border">
            {getProjectIcon(id)}
          </div>
        </div>
      ) : (
        <>
          <div className="h-2 bg-gradient-to-r from-primary-500 to-indigo-500"></div>
          <div className="px-6 pt-6">
            <div className="inline-flex p-3 bg-primary-50 dark:bg-primary-950/40 rounded-lg">
              {getProjectIcon(id)}
            </div>
          </div>
        </>
      )}

      {/* Card Content */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div className="space-y-4">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white group-hover:text-primary-600">
            {name}
          </h3>

          <p className="text-base text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
            {shortDescription}
          </p>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded text-xs font-semibold bg-gray-105 text-slate-650 dark:bg-slate-800 dark:text-slate-300 border border-gray-200/60 dark:border-dark-border/40"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 5 && (
              <span className="px-2.5 py-1 rounded text-xs font-semibold bg-primary-50 text-primary-600 dark:bg-primary-950/40 dark:text-primary-400">
                +{technologies.length - 5} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-6 mt-6 border-t border-gray-100 dark:border-dark-border/40">
          <Link
            to={`/project/${id}`}
            className="inline-flex items-center space-x-1 text-base font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="h-4.5 w-4.5" />
          </Link>

          <div className="flex items-center space-x-3">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                title="View Source on GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                title="Live Demo"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
