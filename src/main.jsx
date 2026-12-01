import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { StoreProvider } from './app/StoreContext';
import { ToastProvider } from './app/ToastContext';
import { UiProvider } from './app/UiContext';
import './styles/tokens.css';
import './styles/base.css';
import './styles/storefront.css';
import './styles/admin.css';
import './styles/rider.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StoreProvider>
      <ToastProvider>
        <UiProvider>
          <App />
        </UiProvider>
      </ToastProvider>
    </StoreProvider>
  </React.StrictMode>,
);
