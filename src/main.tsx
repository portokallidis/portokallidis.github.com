import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import { registerPortfolioTool } from './webmcp';
import './styles.css';

const root = document.getElementById('root')!;
const printedYear = root.querySelector<HTMLTimeElement>('.copyright time')?.dateTime;
const app = <StrictMode><BrowserRouter><App initialYear={Number(printedYear) || undefined} /></BrowserRouter></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

const unregister = registerPortfolioTool(document);
if (import.meta.hot && unregister) import.meta.hot.dispose(unregister);
