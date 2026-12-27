import React from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="group relative inline-flex h-[44px] items-center justify-center rounded-full focus-visible:outline-2"
    >
      {/* Track: 56px × 30px with 1px subtle border and 3px inner padding */}
      <span
        className="relative flex h-[30px] w-[56px] items-center rounded-full border border-subtle p-[3px] transition-all duration-500 group-hover:border-[var(--border-strong)]"
        style={{
          background: isDark
            ? 'rgba(24, 34, 48, 0.72)'
            : 'rgba(255, 255, 255, 0.78)',
        }}
      >
        {/* Subtle icons in track (12px) */}
        <span
          className={`absolute left-[8px] flex items-center justify-center transition-opacity duration-300 ${
            isDark ? 'opacity-40 text-[#f5f5f5]' : 'opacity-0'
          }`}
        >
          <Sun className="h-3 w-3" />
        </span>
        <span
          className={`absolute right-[8px] flex items-center justify-center transition-opacity duration-300 ${
            isDark ? 'opacity-0' : 'opacity-45 text-[#151921]'
          }`}
        >
          <Moon className="h-3 w-3" />
        </span>

        {/* Sliding circle: 22px diameter (56 - 2 border - 6 padding - 22 = 26px travel) */}
        <span
          className={`relative z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark
              ? 'translate-x-[26px] bg-gradient-to-br from-[#ff7a3d] to-[#ff4f8b] text-white'
              : 'translate-x-0 bg-[#151921] text-[#f4f1ec]'
          }`}
        >
          {isDark ? (
            <Moon className="h-3 w-3 transition-transform duration-500 group-hover:-rotate-12" />
          ) : (
            <Sun className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
          )}
        </span>
      </span>
    </button>
  );
}
