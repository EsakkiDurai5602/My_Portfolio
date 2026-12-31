/* eslint-disable react-refresh/only-export-components */
import {
  Code2,
  Server,
  Cloud,
  Database,
  Cpu,
  Terminal,
  Wrench,
  Layers,
  Shield,
  Container,
  GitBranch,
  Globe,
  Smartphone,
  Sparkles,
  Workflow,
  FileCode,
  Zap,
  Lock,
} from 'lucide-react';

// Clean minimal brand SVG glyphs (zero heavy external icon bundle)
export const BrandMark = ({ name, className = 'w-4 h-4' }) => {
  switch (name) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9.5 16.2c1.8.8 5.2.6 6.2-.5M8.2 13.4c2.4.9 6.6.8 7.8-.6M10.5 10.6c1.5.5 4.2.4 5-.5M16.5 12.2c1.6-.4 2.7.5 2.4 1.8-.2 1.1-1.2 1.8-2.6 2M12.2 3c1.6 1.8-.4 3.4-.2 5.2M14.7 4.2c1 1.2-.2 2.2-.1 3.4M6 18.6c2.5 1.4 9.5 1.4 12 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'spring':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M19.8 4.4C18 8.3 15 10.5 11.4 11.2 7.8 11.9 4.7 13.8 4.2 19.2c5.4.6 9.5-1.2 12.2-4.2 2.7-3 3.8-6.8 3.4-10.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.4 18.2c2.1-3.1 5.6-5.2 9.4-6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7.5 14.5h9.2a3.3 3.3 0 0 0 .4-6.58A4.7 4.7 0 0 0 8.1 6.7a3.6 3.6 0 0 0-.6 7.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 17.8c3.6 2.2 9.4 2.2 13 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.8 17l2.1.6-.6 2.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 13.5h13.5c1.5 0 2.7-.8 3.2-2-.9-.5-2-.4-2.7.2-.2-.9-.9-1.5-1.7-1.7-.4.9-.2 2 .4 2.7M3 13.5c0 3.7 2.8 6 7.2 6 4.4 0 7.6-2.1 8.8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="6" y="10" width="2.4" height="2.4" rx=".4" stroke="currentColor" strokeWidth="1.4" />
          <rect x="9.2" y="10" width="2.4" height="2.4" rx=".4" stroke="currentColor" strokeWidth="1.4" />
          <rect x="12.4" y="10" width="2.4" height="2.4" rx=".4" stroke="currentColor" strokeWidth="1.4" />
          <rect x="9.2" y="6.8" width="2.4" height="2.4" rx=".4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,2.5 20.5,7 20.5,17 12,21.5 3.5,17 3.5,7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 5.5v3.5M12 15v3.5M6.3 8.8l3 1.7M14.7 13.5l3 1.7M17.7 8.8l-3 1.7M9.3 13.5l-3 1.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3c.4 4.8 4.2 8.6 9 9-4.8.4-8.6 4.2-9 9-.4-4.8-4.2-8.6-9-9 4.8-.4 8.6-4.2 9-9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M15.4 4.5 9.2 10.7a4.6 4.6 0 0 0 6.5 6.5l2.8-2.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 12.2h8.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M12.2 7.7 9.6 5.1" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'database':
      return <Database className={className} />;
    case 'code':
      return <Code2 className={className} />;
    default:
      return <Cpu className={className} />;
  }
};

export const getSkillIcon = (skillName) => {
  const lower = skillName.toLowerCase();
  if (lower.includes('java 21') || lower === 'java') return <BrandMark name="java" className="w-4 h-4" />;
  if (lower.includes('spring')) return <BrandMark name="spring" className="w-4 h-4" />;
  if (lower.includes('aws') || lower.includes('amazon') || lower.includes('api gateway')) return <BrandMark name="aws" className="w-4 h-4" />;
  if (lower.includes('react')) return <BrandMark name="react" className="w-4 h-4" />;
  if (lower.includes('docker')) return <BrandMark name="docker" className="w-4 h-4" />;
  if (lower.includes('kubernetes')) return <BrandMark name="kubernetes" className="w-4 h-4" />;
  if (lower.includes('gemini') || lower.includes('rag') || lower.includes('llm') || lower.includes('agent')) return <BrandMark name="gemini" className="w-4 h-4" />;
  if (lower.includes('mcp')) return <Workflow className="w-3.5 h-3.5" />;
  if (lower.includes('postgres') || lower.includes('mysql') || lower.includes('mongo') || lower.includes('dynamo') || lower.includes('sqlite') || lower.includes('hibernate') || lower.includes('jpa')) return <Database className="w-3.5 h-3.5" />;
  if (lower.includes('jwt') || lower.includes('security') || lower.includes('cognito') || lower.includes('iam')) return <Lock className="w-3.5 h-3.5" />;
  if (lower.includes('git') || lower.includes('ci/cd')) return <GitBranch className="w-3.5 h-3.5" />;
  if (lower.includes('linux') || lower.includes('postman') || lower.includes('maven') || lower.includes('npm')) return <Terminal className="w-3.5 h-3.5" />;
  if (lower.includes('expo') || lower.includes('native')) return <Smartphone className="w-3.5 h-3.5" />;
  if (lower.includes('next') || lower.includes('html') || lower.includes('css') || lower.includes('vite') || lower.includes('tailwind') || lower.includes('bootstrap') || lower.includes('router')) return <Globe className="w-3.5 h-3.5" />;
  if (lower.includes('node') || lower.includes('express') || lower.includes('fastapi') || lower.includes('nginx') || lower.includes('rest') || lower.includes('websocket')) return <Server className="w-3.5 h-3.5" />;
  if (lower.includes('vs code') || lower.includes('intellij') || lower.includes('workbench')) return <Wrench className="w-3.5 h-3.5" />;
  if (lower.includes('typescript') || lower.includes('javascript') || lower.includes('python') || lower.includes('c++') || lower.includes('sql')) return <FileCode className="w-3.5 h-3.5" />;
  return <Zap className="w-3.5 h-3.5" />;
};

export const getCategoryMeta = (category) => {
  switch (category) {
    case 'Programming Languages':
      return {
        icon: Terminal,
        iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300 border-blue-100 dark:border-blue-400/20',
      };
    case 'Backend Development':
      return {
        icon: Server,
        iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300 border-emerald-100 dark:border-emerald-400/20',
      };
    case 'Frontend Development':
      return {
        icon: Layers,
        iconBg: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300 border-cyan-100 dark:border-cyan-400/20',
      };
    case 'Databases':
      return {
        icon: Database,
        iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300 border-indigo-100 dark:border-indigo-400/20',
      };
    case 'Cloud and DevOps':
      return {
        icon: Cloud,
        iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300 border-amber-100 dark:border-amber-400/20',
      };
    case 'AI and Emerging Technologies':
      return {
        icon: Sparkles,
        iconBg: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300 border-violet-100 dark:border-violet-400/20',
      };
    case 'Developer Tools':
      return {
        icon: Wrench,
        iconBg: 'bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300 border-slate-200 dark:border-slate-400/20',
      };
    default:
      return {
        icon: Shield,
        iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300 border-blue-100 dark:border-blue-400/20',
      };
  }
};

export const FloatingBadge = ({ children, label, className = '' }) => (
  <div
    className={`hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-2xl glass-pill shadow-soft text-slate-600 dark:text-slate-300 text-xs font-medium pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {children}
    {label && <span className="font-mono text-[11px] opacity-80">{label}</span>}
  </div>
);

export { Container };
