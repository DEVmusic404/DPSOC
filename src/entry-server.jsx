import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { pageForPath } from './pages';
export function render(path = "/") { return renderToString(<App page={pageForPath(path)}/>); }
