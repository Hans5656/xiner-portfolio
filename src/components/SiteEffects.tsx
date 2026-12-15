import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function SiteEffects() {
  const { pathname } = useLocation();
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('main > section, main > header, main > div > section, [data-reveal]'));
    let observer: IntersectionObserver | undefined;
    if (!reduced && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-wait');
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
      elements.forEach(element => {
        element.classList.add('reveal-item');
        if (element.getBoundingClientRect().top > window.innerHeight) element.classList.add('reveal-wait');
        observer?.observe(element);
      });
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      observer?.disconnect();
      elements.forEach(element => element.classList.remove('reveal-wait'));
    };
  }, [pathname]);
  return <div className="reading-progress" ref={progress} aria-hidden="true" />;
}
