import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { VanoceApp } from './pages/VanoceApp';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <VanoceApp />
  </React.StrictMode>
);