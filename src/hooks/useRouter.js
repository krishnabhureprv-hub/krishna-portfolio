import { useCallback, useEffect, useState } from 'react';

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function useRouter() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to, { scroll = true, hash = null } = {}) => {
    const nextPath = normalizePath(to);
    const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;

    if (window.location.pathname + window.location.hash !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }
    setPathname(nextPath);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      });
    } else if (scroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { pathname, navigate };
}
