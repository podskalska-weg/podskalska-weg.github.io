import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/ukol.css';
import { UkolApp } from './UkolApp';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UkolApp />
  </React.StrictMode>
);
