import React from 'react';
import { Link } from 'react-router-dom';

export default function Experience() {
  return (
    <div className="bg-surface selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      {/* TopNavBar */}
      <nav className="bg-[#f9f9f9]/80 dark:bg-zinc-900/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="flex justify-between items-center w-full px-8 py-6 max-w-6xl mx-auto">
          <Link className="text-xl font-serif italic text-zinc-900 dark:text-zinc-100" to="/">Xiner Shi</Link>
          <div className="hidden md:flex items-center gap-10 font-serif font-light tracking-tight italic">
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/">Home</Link>
            <Link className="text-[#8b493f] dark:text-[#a86156] border-b border-[#8b493f] pb-1 hover:text-[#8b493f] transition-colors duration-300" to="/experience">Experience</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/thesis">Thesis</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/content">Content</Link>
          </div>
          <div className="flex items-center gap-6">
            <a className="text-[#8b493f] font-serif italic hover:underline underline-offset-4" href="mailto:arielshj0506@gmail.com">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 py-16 md:py-24">
        {/* Hero Section */}
        <header className="mb-16">
          <span className="font-serif italic text-[#8b493f] text-lg mb-2 block">Archive of Practice</span>
          <h1 className="font-serif text-6xl md:text-7xl font-light tracking-tight text-zinc-900 leading-tight">
            Experience
          </h1>
        </header>

        {/* Experience Sections */}
        <div className="space-y-32">
          {/* Section 1: Research Analyst */}
          <section>
            <div className="mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-zinc-900 leading-tight">Research Analyst (Expert Network) — China Insights Consultancy</h2>
              <p className="font-label text-sm tracking-widest text-primary mt-2 uppercase font-semibold">Nov 2022 – May 2023</p>
            </div>
            <div className="bento-card p-10 md:p-14 rounded-2xl">
              <div className="prose prose-lg max-w-none font-body text-on-surface">
                <ul className="space-y-6 list-none p-0">
                  <li className="flex items-start gap-4">
                    <span className="text-primary mt-1.5">•</span>
                    <span>I worked as a research analyst in the expert network team, mainly supporting brokerage clients. The role of the team was to help investors connect with industry experts (such as former employees, practitioners, or speakers from roadshows) to gain first-hand insights into specific sectors.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-primary mt-1.5">•</span>
                    <span>The main challenge was that client requests were often vague but urgent, while compliance requirements were strict. At any given time, I was handling around <b>10–15 projects in parallel</b>. For example, clients might ask for “experts in perovskite solar cell materials” or “people familiar with the electronic rearview mirror market.” I needed to quickly understand the industry, identify key companies, and find suitable experts who had relevant experience but had left listed companies for more than six months.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-primary mt-1.5">•</span>
                    <span>In practice, this meant doing <b>rapid desk research</b>, mapping out target companies, and reaching out across multiple channels to screen candidates. Within a short time frame (often within one hour), I was expected to recommend 2–3 qualified experts for client interviews.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-primary mt-1.5">•</span>
                    <span>During this period, demand for <b>AI-related experts</b> increased significantly with the release of new large language models. I worked on multiple projects related to AI and gradually built an understanding of different LLM products and the broader industry landscape.</span>
                  </li>
                </ul>
              </div>
              {/* Metrics Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/30 text-center">
                  <div className="text-4xl font-headline font-bold text-primary mb-2">10-15</div>
                  <div className="text-xs tracking-widest uppercase text-on-surface-variant font-medium">Parallel Projects</div>
                </div>
                <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/30 text-center">
                  <div className="text-4xl font-headline font-bold text-primary mb-2">2-3</div>
                  <div className="text-xs tracking-widest uppercase text-on-surface-variant font-medium">Experts in 1hr</div>
                </div>
                <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/30 text-center">
                  <div className="text-4xl font-headline font-bold text-primary mb-2">AI & LLM</div>
                  <div className="text-xs tracking-widest uppercase text-on-surface-variant font-medium">Industry Focus</div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Tourism Case Study */}
          <section>
            <div className="mb-12">
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-zinc-900 leading-tight">Tour Guide & Program Coordinator</h2>
              <p className="font-label text-sm tracking-widest text-primary mt-2 uppercase font-semibold">Shanghai KMT Trip & Jenny’s China Tour | 2019 – 2022</p>
            </div>
            <div className="flex flex-col items-center gap-16">
              {/* Hero Image */}
              <div className="w-full flex justify-center">
                <img alt="Wukang Road Tour" className="shadow-xl" src="/images/wukang-tour.jpg" style={{ width: '100%', maxWidth: '900px', height: 'auto', borderRadius: '12px', objectFit: 'contain' }} referrerPolicy="no-referrer" />
              </div>
              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
                <div className="space-y-12">
                  <div className="flex gap-6">
                    <div className="text-3xl">🚀</div>
                    <div className="prose max-w-none font-body text-on-surface">
                      <h4 className="font-serif text-xl font-semibold text-zinc-900 mb-2">Product Design & Independent Operation</h4>
                      <p>After the pandemic, when large-scale travel was restricted, I independently developed local tourism products in Shanghai. I designed three signature routes (Wukang Road, Shan Road, and the Bund), blending cultural storytelling with curated stops like coffee and dessert shops. I promoted these routes through my own social media accounts and personally led around <b>100 citywalk sessions</b> within a year, serving both corporate clients (e.g., team-building activities, Singapore Chamber of Commerce) and individual customers, most of which were <b>fully booked</b>.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="text-3xl">💡</div>
                    <div className="prose max-w-none font-body text-on-surface">
                      <h4 className="font-serif text-xl font-semibold text-zinc-900 mb-2">End-to-End Travel Management</h4>
                      <p>In addition to tours, I also handled customized travel planning. For small private groups (usually under five people), I was responsible for the full process—from itinerary design and hotel/transport bookings to on-site coordination and real-time support during the trip. Some clients did not require me as a guide but relied on me to design and manage their entire travel experience directly.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-12">
                  <div className="flex gap-6">
                    <div className="text-3xl">🌍</div>
                    <div className="prose max-w-none font-body text-on-surface">
                      <h4 className="font-serif text-xl font-semibold text-zinc-900 mb-2">Cross-Cultural Communication</h4>
                      <p>Before the pandemic, I mainly worked with international clients, including study tours, corporate visits, and small private groups. I led tours in English for diverse audiences, such as university students, corporate clients, and international visitors from regions including the Middle East and Europe. My role required adapting content and pacing to different cultural expectations—for example, balancing efficiency-focused itineraries with more experience-oriented, flexible travel styles.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="text-3xl">🛡️</div>
                    <div className="prose max-w-none font-body text-on-surface">
                      <h4 className="font-serif text-xl font-semibold text-zinc-900 mb-2">Crisis Management & Resilience</h4>
                      <p>Across these experiences, I became comfortable <b>managing uncertainty</b>, handling unexpected situations, and adjusting experiences in real time. In one case, when a participant experienced a serious health emergency during a trip, I coordinated extended accommodation, flight changes, and local support to ensure both the individual and the group were properly taken care of.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#f3f3f3] dark:bg-zinc-800 py-16 px-8 mt-24">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-6xl mx-auto gap-8">
          <div className="font-serif text-xs tracking-widest uppercase text-zinc-500 dark:text-zinc-400 italic">
            XINER SHI • ARIELSHJ0506@GMAIL.COM
          </div>
          <div className="flex gap-12">
            <br/>
          </div>
        </div>
      </footer>
    </div>
  );
}
