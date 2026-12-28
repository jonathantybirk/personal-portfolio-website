import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { pages, resolve, resumeFile, resumePath } from './App';

const path = window.location.pathname.replace(/\/+$/, '');
const resolved = resolve(path);

if (resolved === resumePath) {
  window.location.replace(resumeFile);
} else if (resolved !== path) {
  window.location.replace(resolved);
} else {
  document.title = pages.find(page => page.path === path)!.title;
  const root = document.getElementById('root')!;
  const app = <React.StrictMode><App path={path} /></React.StrictMode>;
  // Built pages already contain their HTML; in local dev and for the Orbiter demo the root is empty.
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
  else ReactDOM.createRoot(root).render(app);
}
