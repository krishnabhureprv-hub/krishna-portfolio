import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const THEME_STORAGE_KEY = 'portfolio-theme';

function applyTheme(nextTheme) {
  document.documentElement.setAttribute('data-theme', nextTheme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions)
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', nextTheme === 'dark' ? '#101113' : '#FAFAFA');
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(
    (event) => {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const target = event?.currentTarget;
      if (target && typeof target.getBoundingClientRect === 'function') {
        const rect = target.getBoundingClientRect();
        document.documentElement.style.setProperty('--theme-x', `${rect.left + rect.width / 2}px`);
        document.documentElement.style.setProperty('--theme-y', `${rect.top + rect.height / 2}px`);
      } else {
        document.documentElement.style.setProperty('--theme-x', '50%');
        document.documentElement.style.setProperty('--theme-y', '48px');
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (typeof document.startViewTransition === 'function' && !prefersReduced) {
        document.startViewTransition(() => {
          flushSync(() => {
            setTheme(nextTheme);
          });
          applyTheme(nextTheme);
        });
      } else {
        setTheme(nextTheme);
      }
    },
    [theme]
  );

  return { theme, toggleTheme };
}
