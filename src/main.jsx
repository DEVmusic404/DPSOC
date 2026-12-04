import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { pageForPath } from './pages';
const page = pageForPath(window.location.pathname);
const root = document.getElementById('root');
if (root.hasChildNodes()) hydrateRoot(root, <App page={page}/>); else createRoot(root).render(<App page={page}/>);
