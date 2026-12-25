'use client';

import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import { parseHashRoute, type ParsedHashRoute } from '@/lib/studio';

interface HashRouterContextValue {
  route: ParsedHashRoute;
  navigate: (to: string) => void;
}

const HashRouterContext = createContext<HashRouterContextValue | null>(null);

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => {
    window.removeEventListener('hashchange', callback);
  };
}

function getHashSnapshot(): string {
  return window.location.hash || '#/';
}

function getServerHashSnapshot(): string {
  return '#/';
}

export function HashRouter({ children }: { children: React.ReactNode }) {
  const rawHash = useSyncExternalStore(
    subscribeToHash,
    getHashSnapshot,
    getServerHashSnapshot,
  );

  const route = useMemo(() => parseHashRoute(rawHash), [rawHash]);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('#') ? to : `#${to.startsWith('/') ? to : `/${to}`}`;
    if (window.location.hash === target) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    window.location.hash = target;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const value = useMemo(() => ({ route, navigate }), [route, navigate]);

  return (
    <HashRouterContext.Provider value={value}>
      {children}
    </HashRouterContext.Provider>
  );
}

export function useHashRouter(): HashRouterContextValue {
  const ctx = useContext(HashRouterContext);
  if (!ctx) {
    throw new Error('useHashRouter must be used inside HashRouter');
  }
  return ctx;
}

interface HashLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  onNavigate?: () => void;
}

export function HashLink({ to, onClick, onNavigate, children, ...rest }: HashLinkProps) {
  const { navigate } = useHashRouter();
  const href = to.startsWith('#') ? to : `#${to.startsWith('/') ? to : `/${to}`}`;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
    onNavigate?.();
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
