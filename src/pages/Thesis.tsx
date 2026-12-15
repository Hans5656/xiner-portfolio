import React from 'react';
import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';
import PageIntro from '../components/PageIntro';

export default function Thesis() {
  return <div className="site-page">
    <SiteNav />
    <main className="site-main">
      <PageIntro label="Master’s thesis · Computational social science" title="Research" subtitle="One city, many perspectives. A closer look through data." />
      <section className="editorial-section research-opening">
        <p className="section-label">The question</p>
        <h2>What shapes the gap in safety perceptions between tourists and residents?</h2>
        <p className="research-lead">A neighbourhood can feel familiar to someone who lives there and entirely different to someone passing through. My thesis explored that difference across Stockholm, Copenhagen, and Oslo.</p>
        <div className="editorial-grid two-cols">
          <article className="editorial-panel"><h3>Two perspectives on the same place</h3><p>Airbnb reviews captured tourists’ perceptions. Official city surveys provided residents’ perspectives, allowing the two to be compared across neighbourhoods.</p></article>
          <article className="editorial-panel"><h3>From language to a safety measure</h3><p>Semantic text analysis transformed review text into a continuous safety score, making it possible to compare lived experiences with survey and neighbourhood data.</p></article>
        </div>
      </section>
      <section className="editorial-section">
        <div className="section-heading"><p className="section-label">A view across neighbourhoods</p><h2>Different perspectives, mapped together.</h2></div>
        <figure className="research-figure"><img src={`${import.meta.env.BASE_URL}images/thesis-viz.jpg`} alt="Comparison of crime rates and safety perceptions among tourists and residents across neighbourhoods" loading="lazy" /><figcaption>Comparing objective crime rates with perceived safety among tourists and residents.</figcaption></figure>
      </section>
      <section className="editorial-section">
        <div className="section-heading"><p className="section-label">What I found</p><h2>The same neighbourhood can tell different stories.</h2></div>
        <div className="editorial-grid three-cols">
          <article className="editorial-panel"><h3>Residents</h3><p>Perceptions followed a more structured pattern: higher-income neighbourhoods were generally perceived as safer.</p></article>
          <article className="editorial-panel"><h3>Tourists</h3><p>Perceptions were more scattered and less systematically related to underlying neighbourhood conditions.</p></article>
          <article className="editorial-panel"><h3>Behind the gap</h3><p>The difference reflected deeper social and environmental conditions, rather than platform factors alone.</p></article>
        </div>
        <p className="editorial-takeaway">These differences matter for how platforms represent places and how cities understand the distance between a neighbourhood’s reputation and people’s lived experience.</p>
      </section>
      <section className="editorial-section recognition-story">
        <div className="editorial-copy"><p className="section-label">Recognition</p><h2>A connection back to the city.</h2><p>The project received a city-level scholarship in Norrköping for its contribution to urban planning insights.</p></div>
        <div className="recognition-images"><figure><img src={`${import.meta.env.BASE_URL}images/award-ceremony.JPG`} alt="Award ceremony" loading="lazy" /><figcaption>Award ceremony</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}images/scholarship-cert.jpeg`} alt="Scholarship certificate" loading="lazy" /><figcaption>Scholarship certificate</figcaption></figure></div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
