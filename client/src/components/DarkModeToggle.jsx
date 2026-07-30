import { useState, useEffect } from 'react';

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('plant-app-theme');
    if (saved) return saved === 'dark';
    return true; // default to dark
  });

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('plant-app-theme', theme);
  }, [isDark]);

  return (
    <button
      className="dark-mode-toggle"
      onClick={() => setIsDark((prev) => !prev)}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      id="dark-mode-toggle"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className={`dark-mode-toggle__icon ${isDark ? 'dark-mode-toggle__icon--moon' : 'dark-mode-toggle__icon--sun'}`}>
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}
