if (typeof window !== "undefined" && (!(window as any).CSS || !(window as any).CSS.escape)) { (window as any).CSS = (window as any).CSS || {}; (window as any).CSS.escape = (s: string) => String(s).replace(/([^\w-])/g, "\\$1"); }`nimport 'core-js/stable';
import 'regenerator-runtime/runtime';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
