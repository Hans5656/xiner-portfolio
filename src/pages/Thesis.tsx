import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Globe, Home, Building2, Award } from 'lucide-react';

export default function Thesis() {
  return (
    <div className="bg-surface text-on-surface selection:bg-secondary-container min-h-screen">
      {/* TopNavBar */}
      <nav className="bg-[#f9f9f9]/80 dark:bg-zinc-900/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="flex justify-between items-center w-full px-8 py-6 max-w-6xl mx-auto">
          <Link className="text-xl font-serif italic text-zinc-900 dark:text-zinc-100" to="/">Xiner Shi</Link>
          <div className="hidden md:flex items-center gap-10 font-serif font-light tracking-tight italic">
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/">Home</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/experience">Experience</Link>
            <Link className="text-[#8b493f] dark:text-[#a86156] border-b border-[#8b493f] pb-1 hover:text-[#8b493f] transition-colors duration-300" to="/thesis">Thesis</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 hover:text-[#8b493f] transition-colors duration-300" to="/content">Content</Link>
          </div>
          <div className="flex items-center gap-6">
            <a className="text-[#8b493f] font-serif italic hover:underline underline-offset-4" href="mailto:arielshj0506@gmail.com">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-8 max-w-6xl mx-auto">
        {/* Hero Section */}
        <header className="mb-16">
          <p className="font-serif italic text-[#8b493f] mb-2 text-lg">Master's Thesis Project</p>
          <h1 className="font-serif text-5xl md:text-6xl font-light tracking-tight text-zinc-900 leading-tight">
            Thesis
          </h1>
        </header>

        <div className="mb-12 bg-white border border-surface-container-highest rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-sm">
          <div className="relative z-10 max-w-3xl">
            <h2 className="font-serif text-2xl md:text-3xl leading-tight mb-4 italic">
              <span className="font-semibold text-[#8b493f]">What shapes the gap in safety perceptions</span> between tourists and residents?
            </h2>
            <div className="w-16 h-1 bg-[#8b493f] rounded-full"></div>
          </div>
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none flex items-center justify-end pr-10">
            <Globe className="w-[180px] h-[180px]" />
          </div>
        </div>

        {/* Methodology Bento Box */}
        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-surface-container rounded-2xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-label text-xs tracking-[0.2em] text-outline mb-6 small-caps">DATA SOURCES</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-primary">
                    <Home className="w-5 h-5" />
                  </div>
                  <p className="font-body text-on-surface-variant"><strong>Airbnb reviews</strong> — capture tourists' perceptions</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-primary">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <p className="font-body text-on-surface-variant"><strong>Official city surveys</strong> — capture residents' perceptions</p>
                </div>
              </div>
            </div>
            <p className="mt-8 text-sm text-outline font-body">Comparative analysis across Stockholm, Copenhagen, and Oslo.</p>
          </div>
          <div className="bg-primary text-on-primary rounded-2xl p-8 shadow-lg flex flex-col justify-center text-center">
            <h3 className="font-label text-xs tracking-[0.2em] opacity-80 mb-6 small-caps">METHOD</h3>
            <div className="space-y-4">
              <p className="text-3xl font-headline italic">Semantic text analysis</p>
              <div className="w-12 h-0.5 bg-on-primary/30 mx-auto"></div>
              <p className="font-body text-on-primary/90 text-lg leading-relaxed">
                Transforming review text into a continuous safety score to map lived experiences against official data.
              </p>
            </div>
          </div>
        </section>

        {/* Data Visualization Dashboard */}
        <section className="mb-12">
          <div className="bg-surface-container-low rounded-2xl p-8 md:p-12 flex flex-col items-center">
            <h3 className="font-label text-xs tracking-[0.2em] text-outline mb-6 text-center uppercase">Data Visualization Dashboard</h3>
            <div className="w-full max-w-5xl bg-white rounded-xl shadow-sm overflow-hidden p-4 md:p-6">
              <img alt="Data Visualization Chart" className="w-full h-auto object-contain" src="/images/thesis-viz.jpg" referrerPolicy="no-referrer" />
            </div>
            <div className="mt-8 max-w-3xl text-center">
              <p className="text-sm md:text-base font-serif text-zinc-700 italic leading-relaxed">
                Comparing objective crime rates with perceived safety from <span className="text-blue-600 font-semibold">tourists</span> and <span className="text-amber-600 font-semibold">residents</span> across neighborhoods.
              </p>
            </div>
          </div>
        </section>

        {/* Insights & Impact Loop */}
        <section className="mb-12">
          <div className="bg-white border border-surface-container rounded-3xl overflow-hidden shadow-sm">
            <div className="p-8 md:p-12 pb-0">
              <h3 className="font-label text-xs tracking-[0.2em] text-outline mb-8 uppercase">Key Findings</h3>
              <p className="text-2xl md:text-3xl font-headline font-bold text-on-surface leading-tight mb-12 max-w-4xl">
                I found that even within the same neighborhood, <span className="text-primary">tourists and residents can have completely different experiences of safety.</span>
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-surface p-6 rounded-xl border border-surface-container-highest">
                  <h4 className="font-label text-[10px] uppercase tracking-widest text-primary mb-3">Resident Insight</h4>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed">
                    Residents’ perceptions follow a <strong>structured pattern</strong>—higher-income neighborhoods are generally perceived as safer.
                  </p>
                </div>
                <div className="bg-surface p-6 rounded-xl border border-surface-container-highest">
                  <h4 className="font-label text-[10px] uppercase tracking-widest text-primary mb-3">Tourist Insight</h4>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed">
                    Tourists’ perceptions are <strong>more scattered</strong> and less systematically related to underlying conditions, shaped by short-term stays.
                  </p>
                </div>
                <div className="bg-surface p-6 rounded-xl border border-surface-container-highest">
                  <h4 className="font-label text-[10px] uppercase tracking-widest text-primary mb-3">The Driver</h4>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed">
                    The gap is <span className="text-primary font-medium">not driven by platform factors</span> but reflects deeper neighborhood social and environmental conditions.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-8 md:p-12 border-t border-surface-container">
              <div className="max-w-4xl">
                <h3 className="font-label text-xs tracking-[0.2em] text-outline mb-6 uppercase">Why It Matters</h3>
                <div className="space-y-6">
                  <p className="text-xl md:text-2xl font-body text-on-surface leading-relaxed">
                    Urban safety is a socially constructed perception shaped by how different groups experience the same place.
                  </p>
                  <p className="text-xl md:text-2xl font-body text-on-surface leading-relaxed">
                    These insights <span className="font-bold text-primary">help platforms better represent places</span> and <span className="font-bold text-primary">help cities identify neighborhoods</span> where reputation and lived experience diverge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recognition Section */}
        <section className="mb-12">
          <div className="bg-[#795650] text-white rounded-2xl p-8 md:p-12">
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              <div className="lg:w-1/3">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-8 h-8 text-white fill-white" />
                  <h3 className="font-label text-[10px] tracking-[0.2em] uppercase opacity-80">Recognition</h3>
                </div>
                <p className="text-xl font-headline italic leading-relaxed">
                  This project was awarded a <strong>city-level scholarship</strong> in <strong>Norrköping</strong> for its contribution to urban planning insights.
                </p>
              </div>
              <div className="lg:w-2/3 flex flex-wrap md:flex-nowrap items-center gap-6 w-full">
                <div className="flex flex-col items-center gap-2">
                  <img alt="Award Ceremony" className="h-[280px] w-auto rounded-lg shadow-lg object-cover" src="/images/award-ceremony.jpg" referrerPolicy="no-referrer" />
                  <p className="text-[10px] uppercase tracking-widest opacity-70 text-center font-label">Award Ceremony</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <img alt="Scholarship Certificate" className="h-[280px] w-auto rounded-[4px] object-contain" src="/images/scholarship-cert.jpg" style={{ boxShadow: 'rgba(0, 0, 0, 0.3) 0px 10px 30px' }} referrerPolicy="no-referrer" />
                  <p className="text-[10px] uppercase tracking-widest opacity-70 text-center font-label">Scholarship Certificate</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container border-t border-surface-variant py-8 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-6xl mx-auto gap-4">
          <p className="font-serif text-xs tracking-widest uppercase text-zinc-500 italic">Xiner Shi • arielshj0506@gmail.com</p>
          <div className="flex gap-8">
            <br/>
          </div>
        </div>
      </footer>
    </div>
  );
}
