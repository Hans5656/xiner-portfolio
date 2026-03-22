import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Newspaper } from 'lucide-react';

export default function Content() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      {/* TopNavBar */}
      <nav className="bg-background/80 backdrop-blur-md top-0 sticky z-50 border-b border-surface-variant/30">
        <div className="flex justify-between items-center w-full px-8 py-6 max-w-6xl mx-auto">
          <Link className="text-xl font-serif italic text-zinc-900" to="/">Xiner Shi</Link>
          <div className="hidden md:flex items-center gap-10 font-serif font-light tracking-tight italic">
            <Link className="font-serif font-light tracking-tight italic text-zinc-500 hover:text-[#8b493f] transition-colors" to="/">Home</Link>
            <Link className="font-serif font-light tracking-tight italic text-zinc-500 hover:text-[#8b493f] transition-colors" to="/experience">Experience</Link>
            <Link className="font-serif font-light tracking-tight italic text-zinc-500 hover:text-[#8b493f] transition-colors" to="/thesis">Thesis</Link>
            <Link className="font-serif font-light tracking-tight italic text-[#8b493f] border-b border-[#8b493f] pb-1" to="/content">Content</Link>
          </div>
          <div className="flex items-center gap-6">
            <a className="text-[#8b493f] font-serif italic hover:underline underline-offset-4" href="mailto:arielshj0506@gmail.com">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 py-12 space-y-12">
        {/* Section 1: Header & Thumbnails */}
        <header className="mb-16">
          <span className="font-serif italic text-[#8b493f] text-lg mb-2 block">Content Creator</span>
          <h1 className="font-serif text-5xl md:text-6xl font-light tracking-tight text-zinc-900 leading-tight">
            Content Creation <span className="text-on-surface-variant font-light italic text-2xl md:text-3xl block md:inline">(Xiaohongshu & Bilibili)</span>
          </h1>
        </header>

        <section className="grid grid-cols-2 gap-6 max-w-5xl mx-auto">
          <a className="block bg-white rounded-2xl overflow-hidden card-shadow relative group cursor-pointer aspect-video-custom transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-2xl" href="https://www.xiaohongshu.com/explore/62d93b2e000000001200cf85?app_platform=ios&app_version=9.8&share_from_user_hidden=true&xsec_source=app_share&type=video&xsec_token=CB5eLb5HFzW7jyK1hlW1QVQGUdlZX6Vy0QqV7WRJqGYWk=&author_share=1&xhsshare=WeixinSession&shareRedId=N0s1M0hGSDk2NzUyOTgwNjY0OTc7OElN&apptime=1774046894&share_id=6864968e63504bdab5d643f3b6547af6" target="_blank" rel="noopener noreferrer">
            <img alt="Jiangnan Water Towns PK" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" src="/images/jiangnan.jpg" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors">
              <div className="bg-primary/80 p-4 rounded-full shadow-xl transform group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-white fill-white" />
              </div>
            </div>
          </a>
          <a className="block bg-white rounded-2xl overflow-hidden card-shadow relative group cursor-pointer aspect-video-custom transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-2xl" href="https://www.xiaohongshu.com/explore/630c8dec00000000120388b9?app_platform=ios&app_version=9.8&share_from_user_hidden=true&xsec_source=app_share&type=video&xsec_token=CB733oNAKDLvtIU5grTWsYLPE0G1PHVCgFRHBIm3yB81I=&author_share=1&xhsshare=WeixinSession&shareRedId=N0s1M0hGSDk2NzUyOTgwNjY0OTc7OElN&apptime=1774046888&share_id=7dc1eb834f964ff19c99323e1b08a295" target="_blank" rel="noopener noreferrer">
            <img alt="Wukang Road" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" src="/images/wukang-road.jpg" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors">
              <div className="bg-primary/80 p-4 rounded-full shadow-xl transform group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-white fill-white" />
              </div>
            </div>
          </a>
        </section>

        {/* Section 2: What I built */}
        <section className="bg-white rounded-2xl p-8 md:p-12 border border-zinc-100 shadow-sm">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
              <div className="w-full md:w-1/3">
                <span className="font-serif italic text-[#8b493f] text-base mb-2 block">The Pivot</span>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-zinc-900 leading-tight">What I built</h2>
              </div>
              <div className="w-full md:w-2/3">
                <p className="font-serif text-lg md:text-xl text-zinc-800 leading-relaxed italic mb-6 border-l-2 border-[#8b493f]/20 pl-6">
                  "Instead of competing in a shrinking market, I used content as a way to present my storytelling style and connect with potential customers."
                </p>
                <div className="space-y-4 text-zinc-600 leading-relaxed text-base md:text-lg font-body">
                  <p>
                    During the COVID-19 period, when inbound tourism nearly stopped, I created my own content platform to showcase my work as a tour guide and attract clients directly.
                  </p>
                  <p>
                    This platform became more than just a portfolio; it was a direct bridge to users, allowing me to build trust through authentic storytelling before they even booked a tour.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2.5: Insights Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
          <div className="bg-white p-10 rounded-3xl border border-zinc-100 shadow-sm space-y-4">
            <h3 className="font-serif text-2xl mb-4 flex items-center gap-3 text-zinc-900">
              <span className="text-3xl">💡</span>
              What I noticed
            </h3>
            <p className="text-zinc-600 leading-relaxed font-body text-lg">
              I realized that many travelers <b>struggled to make decisions</b> when planning trips. Online content often provided fragmented recommendations (“go to A”, “go to B”), but lacked direct <b>comparisons</b> between similar <b>options</b>.
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl border border-zinc-100 shadow-sm space-y-4">
            <h3 className="font-serif text-2xl mb-4 flex items-center gap-3 text-zinc-900">
              <span className="text-3xl">🚀</span>
              What I did
            </h3>
            <div className="text-zinc-600 leading-relaxed space-y-4 font-body text-lg">
              <p>I created <b>comparison-based travel content</b> to help users make clearer decisions. For example:</p>
              <ul className="list-disc ml-5 space-y-2 text-base">
                <li>Comparing different observation decks in Lujiazui (Shanghai Tower, Oriental Pearl Tower, SWFC, Jin Mao Tower)</li>
                <li>Comparing five major water towns near Shanghai</li>
                <li>Analyzing different ways to experience the Huangpu River (public ferry vs. cruise)</li>
              </ul>
              <p>These videos focused on <b>practical experience differences</b> rather than generic recommendations.</p>
            </div>
          </div>
        </section>

        {/* Section 3: Outcome - Dashboard Stats */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Metric 1 */}
            <div className="bg-white p-8 rounded-2xl card-shadow border border-surface-variant/20 flex flex-col justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest font-bold text-on-surface-variant/60 mb-1">Followers</div>
                <div className="text-4xl font-headline font-bold text-primary mb-4">40,000+</div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  This approach quickly gained traction and helped me build an audience of over 40,000 followers. More importantly, it brought in direct inquiries from users seeking customized travel experiences.
                </p>
              </div>
            </div>
            {/* Metric 2 */}
            <div className="bg-white p-8 rounded-2xl card-shadow border border-surface-variant/20 flex flex-col justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest font-bold text-on-surface-variant/60 mb-1">Fully Booked Sessions</div>
                <div className="text-4xl font-headline font-bold text-primary mb-4">100+</div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Based on this demand, I designed and launched my own citywalk products in Shanghai, leading around 100 sessions within one year, most of which were fully booked.
                </p>
              </div>
            </div>
            {/* Metric 3 */}
            <div className="bg-white p-8 rounded-2xl card-shadow border border-surface-variant/20 flex flex-col justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest font-bold text-on-surface-variant/60 mb-1">Brand Reach</div>
                <div className="text-3xl font-headline font-bold text-primary mb-4 flex items-center gap-2">
                  <Newspaper className="w-8 h-8" />
                  Featured Media
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  During this period, I was also interviewed by Liberation Daily and Xinmin Weekly on the recovery of domestic and international tourism, which further expanded the reach of my work.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-primary/5 rounded-2xl p-8 text-center max-w-4xl mx-auto border border-primary/10">
            <p className="font-headline text-xl italic text-primary leading-relaxed">
              Through this process, I not only built an audience, but also developed a way to <b>connect content, user needs, and real-world services</b>.
            </p>
          </div>
        </section>

        {/* Section 4: Virtual Tour Host */}
        <section className="bg-white rounded-2xl p-10 card-shadow border border-surface-variant/20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-5/12 grid grid-cols-2 gap-4 border-b md:border-b-0 md:border-r border-surface-variant/20 pb-10 md:pb-0 md:pr-10">
              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant/60">Sessions</div>
                <div className="text-4xl font-headline font-bold text-primary">50+</div>
              </div>
              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant/60">Viewers</div>
                <div className="text-4xl font-headline font-bold text-primary">120k+</div>
              </div>
              <div className="col-span-2 pt-6 flex justify-start">
                <img alt="Heygo Logo" className="h-10 opacity-60 grayscale hover:grayscale-0 transition-all" src="/images/heygo-logo.png" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="w-full md:w-7/12 space-y-4">
              <h2 className="font-headline text-3xl">Virtual Tour Host <span className="text-primary font-light italic text-2xl">(Heygo Platform)</span></h2>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                During the pandemic, I also <b>experimented with live virtual tours</b> for global audiences, <b>hosting 50+ sessions</b> and <b>reaching over 120,000 viewers</b>. I delivered interactive experiences in real time and provided customized virtual tours for corporate clients who were unable to travel.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-surface-variant/20">
        <div className="flex flex-col md:flex-row justify-center items-center w-full max-w-6xl mx-auto gap-4">
          <div className="font-serif text-xs tracking-widest uppercase text-zinc-400 italic">
            Contact me: arielshj0506@gmail.com
          </div>
        </div>
      </footer>
    </div>
  );
}
