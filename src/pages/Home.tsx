import React from 'react';
import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';
import { Link } from 'react-router-dom';

export default function Home() {
  return <div className="site-page home-page">
    <SiteNav />
    <main className="site-main home-main">
      <section className="home-hero">
        <div><p className="home-kicker">Research · Product · People</p><h1>Xiner Shi</h1><p className="home-tagline">Connecting people, places, and ideas.</p><p className="home-intro-copy">With several years in tourism and cross-cultural exchange, I explore how people understand unfamiliar places — through encounters, stories, and data.</p></div>
        <figure><img src={`${import.meta.env.BASE_URL}images/profile.jpg`} alt="Xiner Shi" /></figure>
      </section>
      <section className="home-chapter" id="experience">
        <div className="home-chapter-heading"><p className="section-label">Experience</p><h2>On the ground.<br />Then a wider lens.</h2><Link to="/experience" className="text-link">Explore the journey</Link></div>
        <div className="home-journey">
          <ol className="home-experience-story">
            <li><span>2019 – 2023</span><div><h3>First, people.</h3><p>International visitors, Shanghai walks, then client research at CIC. Different settings, the same starting point: listen closely.</p></div></li>
            <li><span>2024 – 2026</span><div><h3>Then, a different lens.</h3><p>In Sweden, computational social science gave my questions about people and places a new language: data.</p></div></li>
            <li><span>2026 – Present</span><div><h3>Back to China, with new questions.</h3><p>At Glopen, I connect overseas companies, business schools, and executives with China’s technology and business communities.</p></div></li>
          </ol>
          <figure className="home-experience-image"><img src={`${import.meta.env.BASE_URL}images/robot-encounter.png`} alt="A visitor interacting with a humanoid robot" loading="lazy" /><figcaption>A different kind of encounter: technology up close.</figcaption></figure>
        </div>
      </section>
      <section className="home-chapter home-research" id="research">
        <div className="home-chapter-heading"><p className="section-label">Research</p><h2>Same streets.<br />Different feelings.</h2><p className="home-research-summary">Why can a neighbourhood feel safe to a visitor and different to someone who lives there? My master’s research explored the gap through Airbnb reviews and city surveys.</p><Link to="/research" className="text-link">Read the research</Link></div>
        <figure className="home-research-image"><img src={`${import.meta.env.BASE_URL}images/thesis-viz.jpg`} alt="Comparing tourists’ and residents’ perceptions of neighbourhood safety" loading="lazy" /><figcaption>Three Nordic cities. Two perspectives on safety.</figcaption></figure>
      </section>
      <section className="home-chapter home-content" id="content">
        <div className="home-chapter-heading"><p className="section-label">Content</p><h2>A good story helps<br />you choose.</h2></div>
        <div className="home-content-story">
          <a className="home-creator" href="https://www.xiaohongshu.com/user/profile/5e33ead000000000010073cd" target="_blank" rel="noopener noreferrer"><img src={`${import.meta.env.BASE_URL}images/ariel-avatar.jpg`} alt="Ariel’s travel creator profile" loading="lazy" /><div><span>小施Ariel</span><p>40,000+ followers</p><span className="creator-platform">Xiaohongshu · Travel stories</span></div></a>
          <p>Which water town? Which view? Which way along the river? I make travel content that turns a long list of possibilities into a clearer next step.</p>
          <div className="home-content-actions"><Link to="/content" className="text-link">Explore the stories</Link></div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
