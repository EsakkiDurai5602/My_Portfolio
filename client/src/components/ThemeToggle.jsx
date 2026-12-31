import { Sun, Moon } from 'lucide-react';

const ThemeToggle = ({ theme, toggleTheme }) => {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      className="relative inline-flex h-9 w-16 items-center rounded-full border border-slate-200 bg-slate-100/90 p-1 transition-colors duration-300 hover:border-blue-300 dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-cyan-400/50"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full shadow-sm transition-all duration-300 ${
          isDark
            ? 'translate-x-7 bg-gradient-to-br from-blue-500 to-violet-500 text-white'
            : 'translate-x-0 bg-gradient-to-br from-amber-400 to-orange-400 text-white'
        }`}
      >
        {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
      </span>
      <span
        className={`pointer-events-none absolute right-2 text-slate-400 transition-opacity ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <Moon className="h-3 w-3" />
      </span>
      <span
        className={`pointer-events-none absolute left-2 text-amber-300 transition-opacity ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <Sun className="h-3 w-3" />
      </span>
    </button>
  );
};

export default ThemeToggle;
