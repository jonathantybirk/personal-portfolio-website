import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { orbiterPath, pages as allPages } from './App';

// Used by scripts/prerender.mjs at build time.
export const pages = allPages.map(page => ({
  ...page,
  // The Orbiter iframe must be created in the browser, or its load event can fire before React listens for it.
  html: page.path === orbiterPath ? '' : renderToString(<React.StrictMode><App path={page.path} /></React.StrictMode>),
}));
