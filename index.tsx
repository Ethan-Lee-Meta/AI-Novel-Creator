import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './assets/css/main.css';
import { LanguageProvider } from './contexts/LanguageContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);

// Mount the app
root.render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>
);

// Remove loading screen after mount with fade out effect
const loader = document.getElementById('app-loading');
const appElement = document.getElementById('root');

if (loader) {
  // Small delay to ensure React has painted
  setTimeout(() => {
    loader.style.opacity = '0';
    if (appElement) {
        appElement.style.opacity = '0';
        appElement.style.transition = 'opacity 0.5s ease-in';
        requestAnimationFrame(() => {
            appElement.style.opacity = '1';
        });
    }
    setTimeout(() => {
      loader.remove();
    }, 500);
  }, 300);
}