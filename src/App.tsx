/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Thesis from './pages/Thesis';
import Experience from './pages/Experience';
import Content from './pages/Content';
import SiteEffects from './components/SiteEffects';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <SiteEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/thesis" element={<Thesis />} />
        <Route path="/research" element={<Thesis />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/content" element={<Content />} />
      </Routes>
    </Router>
  );
}

