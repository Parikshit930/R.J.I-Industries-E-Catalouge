import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = "" }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`p-2 border border-border-subtle hover:border-brand-red bg-surface-subtle text-text-secondary hover:text-white transition-all duration-200 flex items-center gap-1.5 font-mono text-xs ${className}`}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label="Toggle Theme"
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
          <span className="hidden md:inline text-[10px] uppercase tracking-wider text-text-muted">LIGHT</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-indigo-600" />
          <span className="hidden md:inline text-[10px] uppercase tracking-wider text-text-muted">DARK</span>
        </>
      )}
    </button>
  );
}
