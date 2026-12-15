import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';
import PageIntro from '../components/PageIntro';

type Chapter = {
  id: string; years: string; keyword: string; context: string;
  period: string; role: string; company: string; website?: string; title: string; perspective: string; story: string[];
  extra?: { label: string; items: { title: string; text: string }[] };
};
const chapters: Chapter[] = [
  {
    id: 'glopen', years: '2026 – Present', keyword: 'China & innovation', context: 'Glopen · Business exchange',
    period: 'Oct 2026 – Present', role: 'Project Manager', company: 'Glopen', website: 'https://gl-open.com/',
    title: 'Bringing global curiosity closer to China.',
    perspective: 'What can a visit to China reveal that a presentation cannot? Meeting the people behind its businesses and technologies brings distant ideas into a more human, tangible context.',
    story: [
      'At Glopen, I help international companies, business schools, and executives explore China through visits and conversations. I connect what a group wants to understand with the people and places that can bring it to life.',
      'This builds on the part of travel I have always enjoyed most: helping curiosity become a genuine encounter with an unfamiliar world.',
    ],
    extra: { label: 'Behind the programmes', items: [
      { title: 'From a brief to a visit', text: 'I work on programme proposals, quotations, partner communication, and practical coordination. Alongside client projects, I am developing and testing a quotation-assistance workflow and organising company-visit resources to make recurring work easier to maintain.' },
    ] },
  },
  {
    id: 'liu', years: '2024 – 2026', keyword: 'People & data', context: 'LiU · Computational social science',
    period: 'Aug 2024 – Jun 2026', role: 'Master’s Programme · 120 credits', company: 'Linköping University, Sweden', website: 'https://liu.se/en',
    title: 'Looking at familiar questions through a new lens.',
    perspective: 'Why can the same place feel so different to different people? Computational social science offers a way to connect individual experiences with wider patterns in society.',
    story: [
      'Working with travellers made me curious about how people interpret places differently. At Linköping University, I explored those questions through social theory, data analysis, machine learning, and simulations of human behaviour.',
      'My thesis brought the question back to cities: using Airbnb reviews and city surveys, I compared how tourists and residents perceived neighbourhood safety in Stockholm, Copenhagen, and Oslo.',
    ],
    extra: { label: 'Methods & selected coursework', items: [
      { title: 'Agent-Based Modelling · 7.5 credits', text: 'Designing and programming models of interacting individuals, running computational experiments, and testing how robust the results are through statistical sensitivity analysis.' },
      { title: 'Machine Learning for Social Science · 7.5 credits', text: 'Supervised and unsupervised learning, including decision trees and k-means: fitting and evaluating models, interpreting results, and examining their relationship with traditional statistics and causal inference.' },
    ] },
  },
  {
    id: 'research', years: '2022 – 2023', keyword: 'Questions & insight', context: 'CIC · Client research',
    period: 'Nov 2022 – May 2023', role: 'Research Analyst', company: 'CIC Consulting', website: 'https://www.cninsights.com/english-index',
    title: 'Finding the person behind the answer.',
    perspective: 'Where do you turn when published information leaves the most important question unanswered? A conversation with someone inside an industry can give reports, assumptions, and investment discussions a first-hand perspective.',
    story: [
      'At CIC, I helped consulting and financial clients find those conversations. Each brief took me into a different industry, starting with what the client needed to understand and whose experience could illuminate it.',
      'I came to see research as a form of translation: connecting a question with someone who could give it depth, context, and a human perspective.',
    ],
    extra: { label: 'From questions to conversations', items: [
      { title: 'From research questions to first-hand insight', text: 'Translated client requirements into research scopes, expert-screening criteria, and interview guides. The team supported needs such as industry reports, investor roadshows, and expert speaking engagements by connecting clients with relevant industry practitioners.' },
      { title: 'Matching, alignment & delivery', text: 'Typically identified 2–3 compliant, high-fit experts within one hour, with a 90%+ delivery success rate. Facilitated pre-interview alignment and coordinated 10–15 concurrent short-cycle projects through prioritisation, progress tracking, and stakeholder communication.' },
    ] },
  },
  {
    id: 'product', years: '2020 – 2022', keyword: 'Routes & stories', context: 'KMT · Travel product design',
    period: 'Sep 2020 – Oct 2022', role: 'Travel Product Manager', company: 'Shanghai KMT International Travel',
    title: 'When travel paused, I looked closer to home.',
    perspective: 'What turns a familiar street into somewhere worth exploring? A thoughtfully designed walk connects places with stories, giving people a reason to look again.',
    story: [
      'When the pandemic changed how people travelled, I looked closer to home. I developed city walks in Shanghai around local history, cultural stories, and the pleasure of noticing everyday places more closely.',
      'From researching a route to walking it with guests, I could see how an idea actually felt on the street — and keep refining it.',
    ],
    extra: { label: 'The work around the walks', items: [
      { title: 'Designing and delivering programmes', text: 'Developed three city-walk products and delivered 100+ events annually with an 85%+ fill rate. Alongside the walks, I prepared corporate programme proposals, coordinated suppliers, and standardised quotations and departure information into reusable templates.' },
    ] },
  },
  {
    id: 'operations', years: '2019 – 2020', keyword: 'Travel & connection', context: 'KMT · International visitors',
    period: 'Jul 2019 – Jun 2020', role: 'Overseas User Operations Specialist', company: 'Shanghai KMT International Travel',
    title: 'Learning to see a place through someone else’s eyes.',
    perspective: 'What helps someone feel at ease in an unfamiliar country? Beyond a well-planned itinerary, it is the care taken to understand their expectations and make room for different ways of seeing.',
    story: [
      'My career began with international visitors from Europe, the Middle East, and Singapore. Working with groups in English taught me to listen for what people needed, adapt when plans changed, and help unfamiliar places feel more approachable.',
      'Those early encounters still shape how I work: start with the people, then build the experience around them.',
    ],
    extra: { label: 'On the ground', items: [
      { title: 'International group operations', text: 'Supported 200+ overseas groups in English, coordinating itineraries, accommodation, transport, dining, and guided services. Adapted arrangements to cultural expectations and unexpected changes, maintaining zero negative reviews from overseas groups.' },
    ] },
  },
];

export default function Experience() {
  const [active, setActive] = useState('glopen');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-15% 0px -50% 0px', threshold: 0 });
    chapters.forEach(chapter => { const node = document.getElementById(chapter.id); if (node) observer.observe(node); });
    return () => observer.disconnect();
  }, []);
  const jumpTo = (id: string) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
    setActive(id);
  };
  return (
    <div className="site-page experience-page">
      <SiteNav />
      <main className="career-main">
        <PageIntro label="Work, study & the questions in between" title="Experience" subtitle="A journey through places, people, and the questions they leave behind." />
        <div className="career-layout">
          <aside className="career-rail" aria-label="Experience navigation">
            <p className="career-rail-label">The journey</p>
            <div className="journey-chapters">{chapters.map(chapter => <button type="button" key={chapter.id} className={`career-rail-item ${active === chapter.id ? 'is-active' : ''}`} aria-current={active === chapter.id ? 'location' : undefined} onClick={() => jumpTo(chapter.id)}><span className="rail-line" /><span className="rail-date">{chapter.years}</span><strong>{chapter.keyword}</strong><span className="rail-company">{chapter.context}</span></button>)}</div>
          </aside>
          <div className="experience-entries">{chapters.map(chapter => (
            <section key={chapter.id} id={chapter.id} className="experience-entry" aria-labelledby={`${chapter.id}-title`} data-reveal>
              <div className="entry-meta"><span>{chapter.website ? <a className="institution-link" href={chapter.website} target="_blank" rel="noopener noreferrer" aria-label={`${chapter.company} official website (opens in a new tab)`}>{chapter.company}</a> : chapter.company}</span><span>{chapter.period}</span></div>
              <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
              <p className="entry-role">{chapter.role}</p>
              <div className="entry-perspective"><p className="entry-question">{chapter.perspective.split('?')[0]}?</p><p className="entry-context">{chapter.perspective.slice(chapter.perspective.indexOf('?') + 1).trim()}</p></div>
              <div className="entry-summary">{chapter.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
              {chapter.extra && <details className="chapter-details"><summary>{chapter.extra.label}<span aria-hidden="true" /></summary><div>{chapter.extra.items.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}{chapter.id === 'glopen' && <figure className="entry-image chapter-photo"><img src={`${import.meta.env.BASE_URL}images/robot-encounter.png`} alt="A visitor interacting with a humanoid robot" loading="lazy" /><figcaption>Technology, experienced up close.</figcaption></figure>}
              {chapter.id === 'operations' && <figure className="entry-image chapter-photo"><img src={`${import.meta.env.BASE_URL}images/shanghai-night.png`} alt="Shanghai’s skyline and Huangpu River at night" loading="lazy" /><figcaption>Shanghai after dark.</figcaption></figure>}
              {chapter.id === 'product' && <figure className="entry-image"><img src={`${import.meta.env.BASE_URL}images/wukang-tour.jpg`} alt="Guiding a city-walk group on Wukang Road, Shanghai" loading="lazy" /><figcaption>City-walk programme delivery, Shanghai.</figcaption></figure>}</div></details>}
              {chapter.id === 'liu' && <Link to="/research" className="entry-research-link">Read the master’s research</Link>}

            </section>
          ))}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
