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
          <p className="home-chapter-summary">Shanghai walks, client research, and studying in Sweden have given me different ways to understand people and places. Today at Glopen, I bring those perspectives together, connecting international visitors with China’s technology and business communities.</p>
          <figure className="home-experience-image">
            <div className="home-lantern-photo">
              <img
                src={`${import.meta.env.BASE_URL}images/shanghai-lanterns.jpg`}
                alt="Xiner and two companions in front of a wall of red and yellow lanterns in Shanghai"
                width={1280}
                height={960}
                loading="lazy"
              />
            </div>
            <figcaption>A day out in Shanghai.</figcaption>
          </figure>
        </div>
      </section>
      <section className="home-chapter home-research" id="research">
        <div className="home-chapter-heading"><p className="section-label">Research</p><h2>Same streets.<br />Different feelings.</h2><Link to="/research" className="text-link">Read the research</Link></div>
        <div className="home-research-story">
          <p className="home-chapter-summary">Why can a neighbourhood feel safe to a visitor and different to someone who lives there? My master’s research explored the gap through Airbnb reviews and city surveys.</p>
          <figure className="home-research-image"><img src={`${import.meta.env.BASE_URL}images/thesis-viz.jpg`} alt="Comparing tourists’ and residents’ perceptions of neighbourhood safety" loading="lazy" /><figcaption>Three Nordic cities. Two perspectives on safety.</figcaption></figure>
        </div>
      </section>
      <section className="home-chapter home-content" id="content">
        <div className="home-chapter-heading"><p className="section-label">Content</p><h2>A good story helps<br />you choose.</h2><Link to="/content" className="text-link">Explore the stories</Link></div>
        <div className="home-content-story">
          <p className="home-chapter-summary">Which water town? Which view? Which way along the river? I make travel content that turns a long list of possibilities into a clearer next step.</p>
          <a className="home-creator" href="https://www.xiaohongshu.com/user/profile/5e33ead000000000010073cd" target="_blank" rel="noopener noreferrer"><img src={`${import.meta.env.BASE_URL}images/ariel-avatar.jpg`} alt="Ariel’s travel creator profile" loading="lazy" /><div><span>小施Ariel</span><p>40,000+ followers</p><span className="creator-platform">Xiaohongshu · Travel stories</span></div></a>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
