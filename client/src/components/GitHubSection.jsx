import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, ExternalLink, RefreshCw } from 'lucide-react';

const GitHubSection = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const username = 'EsakkiDurai5602';

  // Static fallback repositories if API fails or rate limits
  const fallbackRepos = [
    {
      name: 'Springboot_Ecommerce_Project_Edkart',
      description: 'A full-stack e-commerce application built using Spring Boot and React with secure JWT authorization and product management.',
      language: 'Java',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/EsakkiDurai5602/Springboot_Ecommerce_Project_Edkart'
    },
    {
      name: 'Internet_Banking_System',
      description: 'A full-stack internet banking application designed to securely manage account profiles and execute fund transfers.',
      language: 'Java',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/EsakkiDurai5602/Internet_Banking_System'
    },
    {
      name: 'Portfolio_Generator_MERN_stack',
      description: 'A full-stack MERN application that allows software developers to dynamically build and export resume portfolios to high-fidelity PDF.',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/EsakkiDurai5602/Portfolio_Generator_MERN_stack'
    },
    {
      name: 'BookSky-React',
      description: 'A modular, component-based React bookstore frontend catalog highlighting component communication and responsive design.',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/EsakkiDurai5602/BookSky-React'
    }
  ];

  const fetchRepos = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
      if (!response.ok) {
        throw new Error('Failed to fetch repositories');
      }
      const data = await response.json();
      
      // Filter out forks if needed, and take the top 6 repos
      const filteredRepos = data
        .filter(repo => !repo.fork)
        .slice(0, 6);
        
      setRepos(filteredRepos);
    } catch (err) {
      console.warn('GitHub API request failed, loading static fallback repository list:', err.message);
      setError(true);
      setRepos(fallbackRepos);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  return (
    <section className="py-20 bg-gray-50 dark:bg-dark-bg/40 border-b border-gray-100 dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Github className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              GitHub Activity
            </h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Live repositories fetched directly from my GitHub profile.
            </p>
          </div>
          
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 border border-gray-300 hover:border-slate-800 dark:border-slate-700 dark:hover:border-slate-350 text-slate-750 dark:text-slate-300 dark:hover:text-white font-medium px-4 py-2 rounded-lg bg-white dark:bg-dark-card hover:bg-gray-50 transition-colors text-sm"
          >
            <span>Follow @{username}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Repository Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 text-primary-500 animate-spin" />
            <span className="ml-3 text-slate-500 dark:text-slate-400 font-medium">Fetching repositories...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, idx) => (
              <motion.div
                key={repo.name}
                className="flex flex-col justify-between p-6 bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border/60 rounded-xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide">
                      {repo.language || 'Codebase'}
                    </span>
                  </div>
                  
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                    {repo.name.replace(/_/g, ' ').replace(/-/g, ' ')}
                  </h3>
                  
                  <p className="text-xs text-slate-550 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {repo.description || 'No description provided.'}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-5 mt-5 border-t border-gray-100 dark:border-dark-border/40">
                  <div className="flex items-center space-x-4 text-slate-400 text-xs">
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" />
                      {repo.forks_count}
                    </span>
                  </div>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-400 transition-colors"
                  >
                    <span>View Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="text-center mt-6">
            <p className="text-xs text-slate-400 italic">
              Note: Serving static project catalog summary due to temporary network limit/rate limit.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default GitHubSection;
