import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';
import './styles/index.scss';

import { HashRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './components/LoginPage';

import RegisterPage from './components/RegisterPage';
import Editor from './components/Editor';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
      <Route path="/" element={<RegisterPage/>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/editor" element={<Editor/>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/App" element={<App />} />
      </Routes>
    </HashRouter>

  </React.StrictMode>
);
