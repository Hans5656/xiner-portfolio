import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-[#FAFAFA] text-on-surface selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      {/* TopNavBar */}
      <nav className="bg-[#FAFAFA]/80 dark:bg-zinc-900/80 backdrop-blur-md sticky top-0 z-50 no-border flat no-shadows">
        <div className="flex justify-between items-center w-full px-8 py-6 max-w-7xl mx-auto">
          <div className="text-xl font-serif italic text-zinc-900 dark:text-zinc-100">Xiner Shi</div>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10 font-serif font-light tracking-tight italic">
            <Link className="text-[#8b493f] dark:text-[#a86156] border-b border-[#8b493f] pb-1 hover:text-[#8b493f] transition-colors duration-300" to="/">Home</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/experience">Experience</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/thesis">Thesis</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/content">Content</Link>
          </div>
          <div className="flex items-center gap-6">
            <a className="text-[#8b493f] font-serif italic hover:underline underline-offset-4" href="mailto:arielshj0506@gmail.com">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8">
        {/* Hero Section */}
        <section className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="md:col-span-6 lg:col-span-6">
            <p className="font-serif italic text-primary text-xl mb-4"><br/></p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-8 leading-tight">
              Xiner Shi
            </h1>
            <p className="font-serif italic text-xl md:text-3xl text-on-surface-variant mb-8 max-w-2xl leading-relaxed">
              Designing better city experiences through data, stories, and walking routes.
            </p>
            <div className="max-w-2xl">
              <p className="MsoNormal text-xl text-on-surface-variant leading-relaxed mb-6 font-body" style={{ margin: '0cm', lineHeight: 'normal', fontFamily: 'Arial, sans-serif' }}>
                I’m a Master’s student in Computational Social Science at Linköping University, with a background in tourism and content creation. I’m interested in how people experience cities – what they choose to see, how they move, and what makes a place feel welcoming or off-limits.
              </p>
            </div>
          </div>
          <div className="md:col-span-6 lg:col-span-6 relative">
            <div className="aspect-[3/4] md:aspect-square lg:aspect-[4/5] bg-surface-container-low rounded-2xl overflow-hidden shadow-2xl">
              <img alt="profile.jpg" className="w-full h-full object-cover hover:scale-105 transition-all duration-1000" src="https://lh3.googleusercontent.com/aida/ADBb0ui9c3iRUWD8lB3Bgryvhjkg8HGkDmWj7Ad845RT6nPADnF3aEP3RZ9DXvJ7uUK-uGaFUSLBW1AR83Tl-Q6XnbH9hNCz_8wjFaa5IpO1BGx4dQ477Uo5qNwNBBR45GmXxdGPKEsPjetmk3Ai3XxgMkCYYCD6p89hI0RoyH7gsZXc6kiCHCQg4sbN-bp_Bz_4HwOWvg2SkUUZXAxJCh65FxUtIW5tuaVmFZGWHxFlGL7D7HqJnokQcFoapL3oaiu-8yEAE5jBEIaByCw" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/10 -z-10 rounded-full blur-3xl"></div>
          </div>
        </section>

        {/* Narrative Flow Section */}
        <div className="relative space-y-24 pb-24">
          {/* Experience Section */}
          <section className="grid grid-cols-1 md:grid-cols-[20%_80%] gap-8 items-start relative" id="experience">
            {/* Timeline Column */}
            <div className="relative flex flex-col items-center pt-8 md:pt-12">
              <div className="timeline-line hidden md:block"></div>
              <div className="timeline-node w-12 h-12 rounded-full bg-white shadow-md border-2 border-outline-variant/30 flex items-center justify-center text-primary font-serif italic mb-4 relative text-lg font-black">
                01
                <div className="timeline-dot w-2 h-2"></div>
              </div>
              <span className="font-label text-base md:text-lg tracking-widest uppercase text-zinc-800 dark:text-zinc-200 font-black text-center whitespace-nowrap mt-2">Experience</span>
            </div>
            {/* Content Column */}
            <div className="bg-white p-8 md:p-16 rounded-2xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow duration-500 group">
              <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-8 text-zinc-900 font-light" style={{ color: 'rgb(26, 28, 28)' }}>From leading tours to designing and running my own travel experiences</h2>
              <div className="space-y-6 text-on-surface-variant text-lg md:text-xl leading-relaxed font-serif mb-12 italic opacity-90">
                <p>I started my career in tourism, working directly with international and local clients. During the COVID period, instead of waiting for assignments, I designed my own citywalk routes in Shanghai and operated them independently.</p>
                <p>I managed everything end-to-end: understanding client needs, designing itineraries, coordinating logistics, and delivering the experience on-site. Within one year, I ran around 100 sessions, working with both individual clients and organizations.</p>
                <p>This experience shaped how I understand users—not as abstract profiles, but as people making decisions in real, constrained situations.</p>
              </div>
              {/* Product UI Card */}
              <div className="mb-12 max-w-xl">
                <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-outline-variant/10 overflow-hidden flex flex-col sm:flex-row h-auto sm:h-48">
                  <div className="w-full sm:w-1/2 p-3">
                    <img alt="Shanghai Art & Culture Citywalk" className="w-full h-40 sm:h-full object-cover rounded-xl" src="https://lh3.googleusercontent.com/aida/ADBb0uiP_GkhAZqpZ0ao81f0cgyvShp97ejl7PscqkNYQ_oReIpMhhE_bD63_OTCxmdkuCBehHl4Xhy48uv0NXzgXZRbLwO1I6qgyOB8F0eCrr3HHbxi2GSntpoT7qd6uLbeltNCASc8tbfX0cSa4bN3s26N-VoiYi243mSuD4qP0uH9NSQ4LGIPsggyDHWUdhpl4AMBfntSSgKEN40Ww2C3StYl8sDbQUadNXGmuwSO_EhByDdpWyjiOsPdQ9X4JE72YAtC--blA7sv57A" referrerPolicy="no-referrer" />
                  </div>
                  <div className="w-full sm:w-1/2 p-6 flex flex-col justify-center gap-3">
                    <h4 className="font-serif text-xl font-medium text-zinc-900 leading-tight">Shanghai Art & Culture Citywalk</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-secondary-container/30 text-secondary text-xs font-medium rounded-full">✨ 4.9/5 Rating</span>
                      <span className="px-3 py-1 bg-tertiary-container/10 text-tertiary text-xs font-medium rounded-full">100+ Sessions Hosted</span>
                    </div>
                  </div>
                </div>
              </div>
              <Link className="inline-flex items-center gap-2 text-primary font-body text-lg font-medium group-hover:underline underline-offset-8 decoration-2" to="/experience">
                View experience details
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </section>

          {/* Thesis Section */}
          <section className="grid grid-cols-1 md:grid-cols-[20%_80%] gap-8 items-start relative" id="thesis">
            {/* Timeline Column */}
            <div className="relative flex flex-col items-center pt-8 md:pt-12">
              <div className="timeline-line hidden md:block"></div>
              <div className="timeline-node w-12 h-12 rounded-full bg-white shadow-md border-2 border-outline-variant/30 flex items-center justify-center text-primary font-serif italic mb-4 relative text-lg font-black">
                02
                <div className="timeline-dot w-2 h-2"></div>
              </div>
              <span className="font-label text-base md:text-lg tracking-widest uppercase text-zinc-800 dark:text-zinc-200 font-black text-center whitespace-nowrap mt-2">Thesis</span>
            </div>
            {/* Content Column */}
            <div className="">
              <div className="mb-16">
                <h3 className="font-serif italic text-4xl md:text-6xl mb-8 text-primary leading-tight font-light">
                  "What shapes the gap in safety perceptions between tourists and residents?"
                </h3>
                <p className="text-xl md:text-2xl text-on-surface-variant font-body mb-12">
                  Using Airbnb data and survey data from Nordic cities
                </p>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 p-4 md:p-8">
                  <img alt="thesis-visualization" className="w-full h-auto object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida/ADBb0ujQhF5AyPJD6NhXHxd-jRIC5QPE0NdEX_C_L9Qhvmi5I3lmw70SgHJxNUObP49M1vyepIhhV_k-jQoR1omAEeO6KJWNIC4jFrqbUJRjPlAR645kAiA3m2mgaFUdD52YNt6CTbMJc8U9sK4fmPGxspBfvZmTCjx6HYuinohXaXy_gj8bZ6q7sdWfHUIZGJ6-ZayiH9Cxk_8Q3EZrmNS5neuUjGEIOX4R5bIuwwdvTba-4UD3zDOJqN5fXMF-RcndrlD8bcHUwsagpC0" referrerPolicy="no-referrer" />
                  <div className="mt-12 max-w-4xl">
                    <p className="font-serif text-lg md:text-xl text-on-surface-variant leading-relaxed mb-6 italic">
                      This figure compares objective crime rates with how safety is perceived by tourists and residents across neighborhoods. Right now, my research looks at how tourists and residents perceive the same neighborhoods differently. This gap in perception isn't just academic—it's the core of how we design inclusive urban spaces that adapt to different expectations, communication styles, and ways of making decisions.
                    </p>
                    <Link className="font-serif text-primary hover:underline underline-offset-8 decoration-1 flex items-center gap-2 transition-all" to="/thesis">
                      View full project
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Content Section */}
          <section className="grid grid-cols-1 md:grid-cols-[20%_80%] gap-8 items-start relative" id="content">
            {/* Timeline Column */}
            <div className="relative flex flex-col items-center pt-8 md:pt-12">
              <div className="timeline-node w-12 h-12 rounded-full bg-white shadow-md border-2 border-outline-variant/30 flex items-center justify-center text-primary font-serif italic mb-4 relative text-lg font-black">
                03
                <div className="timeline-dot w-2 h-2"></div>
              </div>
              <span className="font-label text-base md:text-lg tracking-widest uppercase text-zinc-800 dark:text-zinc-200 font-black text-center whitespace-nowrap mt-2">Content Creation</span>
            </div>
            {/* Content Column */}
            <div className="bg-white p-8 md:p-16 rounded-2xl border border-outline-variant/10 hover:shadow-md transition-all duration-500 shadow-sm">
              <h2 className="font-serif text-4xl md:text-7xl leading-[1.1] mb-12 text-zinc-900 font-light">Helping users decide what to see through travel storytelling</h2>
              <div className="font-serif italic text-lg md:text-xl text-on-surface-variant leading-relaxed mb-12 max-w-4xl space-y-4 opacity-90">
                <p>During the COVID period, I started creating travel content to present my work and attract clients directly.</p>
                <p>I noticed that many users struggled to make decisions—online content often gave fragmented recommendations, but lacked clear comparisons between similar options.</p>
                <p>To address this, I created comparison-based content, focusing on practical differences between experiences rather than generic suggestions.</p>
                <p>This approach helped me build an audience of 40,000+ followers and led to direct client inquiries. Based on this, I developed my own citywalk products, running around 100 sessions within one year.</p>
              </div>
              {/* Profile Badge Link */}
              <a className="inline-flex items-center mb-8 p-3 -ml-3 rounded-2xl hover:bg-zinc-100 transition-all duration-300 hover:-translate-y-0.5 group gap-6" href="https://www.xiaohongshu.com/user/profile/5e33ead000000000010073cd?xsec_token=ABuGu-I9hB2xvyCFjynwUauingk6wR9oi_i4VbwRvzYJg=&xsec_source=pc_note" target="_blank" rel="noopener noreferrer">
                <div className="relative overflow-hidden rounded-full shrink-0 w-24 h-24">
                  <img alt="Ariel Profile" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida/ADBb0ug_YuSJ65oirTngQDn5RxH2groRyKJ7bCZrdb0_RK2PIN1dBKyT0oflI0cAJxGprw6qCHwu7jhAVJIr0t1lK0ZnTMw6loqe2NahzbyiIhSsFIGsUmAIu3qGKtHvzqX7B0Boquhj49_mZ8nMhl8KRxFywAdOD15bedBRfje9RpiI534P4evVJUNBoSziw5LfYjTh2-1dwMeUCC5vjdq5Zy3jTrM3L7AQEcq0t9j5R8JoMO2l2tAS-Yd25l1OV0v0b0wRvsCv01DLyBg" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif font-semibold text-zinc-900 text-3xl">小施Ariel</span>
                  <span className="font-sans text-on-surface-variant/70 text-lg">40,000+ followers</span>
                </div>
              </a>
              <div className="block">
                <Link className="inline-flex items-center gap-2 text-primary font-body text-lg font-medium hover:underline underline-offset-8 decoration-2" to="/content">
                  Explore content profile
                  <span className="material-symbols-outlined text-base">open_in_new</span>
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* Final CTA */}
        <section className="py-24 text-center max-w-3xl mx-auto">
          <p className="font-serif text-xl md:text-2xl text-on-surface leading-relaxed mb-2 font-light italic">
            Contact me: <a className="text-primary hover:underline underline-offset-4 decoration-1 transition-all" href="mailto:arielshj0506@gmail.com">arielshj0506@gmail.com</a>
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#f3f3f3] dark:bg-zinc-800 py-12 px-8 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto gap-8">
          <div className="font-sans text-sm tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
            Xiner Shi
          </div>
          <div className="flex gap-10 font-sans text-sm tracking-widest uppercase">
            <br/>
          </div>
        </div>
      </footer>
    </div>
  );
}
