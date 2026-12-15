import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export default function SiteNav() {
  const { pathname } = useLocation();
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="site-nav-inner">
        <NavLink className="site-wordmark" to="/">Xiner Shi<span className="wordmark-accent">.</span></NavLink>
        <div className="site-nav-links">
          {[['/', 'Home'], ['/experience', 'Experience'], ['/research', 'Research'], ['/content', 'Content']].map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive || (to === '/research' && pathname === '/thesis')) ? 'site-nav-link is-active' : 'site-nav-link'}>{label}</NavLink>
          ))}
        </div>
        <div className="site-contact-links">
          <a className="site-linkedin" href="https://www.linkedin.com/in/ariel-shi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">LinkedIn</a>
          <a className="site-contact" href="mailto:arielshj0506@gmail.com">Let’s talk</a>
        </div>
      </div>
    </nav>
  );
}
