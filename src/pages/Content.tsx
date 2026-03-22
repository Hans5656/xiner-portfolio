import React from 'react';
import { Link } from 'react-router-dom';

export default function Content() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      {/* TopNavBar */}
      <nav className="bg-background/80 backdrop-blur-md top-0 sticky z-50 border-b border-surface-variant/30">
        <div className="flex justify-between items-center w-full px-8 py-3 max-w-7xl mx-auto">
          <Link className="text-xl font-headline italic text-zinc-900" to="/">Xiner Shi</Link>
          <div className="hidden md:flex gap-8 items-center">
            <Link className="font-headline font-light tracking-tight italic text-zinc-500 hover:text-[#8b493f] transition-colors" to="/">Home</Link>
            <Link className="font-headline font-light tracking-tight italic text-zinc-500 hover:text-[#8b493f] transition-colors" to="/experience">Experience</Link>
            <Link className="font-headline font-light tracking-tight italic text-zinc-500 hover:text-[#8b493f] transition-colors" to="/thesis">Thesis</Link>
            <Link className="font-headline font-light tracking-tight italic text-[#8b493f] border-b border-[#8b493f] pb-1" to="/content">Content</Link>
          </div>
          <button className="bg-primary text-on-primary px-5 py-1.5 rounded-md font-label text-xs uppercase tracking-widest hover:bg-primary-container transition-all">Contact</button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 py-12 space-y-12">
        {/* Section 1: Header & Thumbnails */}
        <header className="text-center space-y-4">
          <h1 className="font-headline text-5xl md:text-6xl tracking-tighter leading-tight">
            Content Creator <br />
            <span className="text-on-surface-variant font-light italic text-3xl md:text-4xl">(Xiaohongshu & Bilibili)</span>
          </h1>
        </header>

        <section className="grid grid-cols-2 gap-6 max-w-5xl mx-auto">
          <a className="block bg-white rounded-2xl overflow-hidden card-shadow relative group cursor-pointer aspect-video-custom transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-2xl" href="https://www.xiaohongshu.com/explore/62d93b2e000000001200cf85?app_platform=ios&app_version=9.8&share_from_user_hidden=true&xsec_source=app_share&type=video&xsec_token=CB5eLb5HFzW7jyK1hlW1QVQGUdlZX6Vy0QqV7WRJqGYWk=&author_share=1&xhsshare=WeixinSession&shareRedId=N0s1M0hGSDk2NzUyOTgwNjY0OTc7OElN&apptime=1774046894&share_id=6864968e63504bdab5d643f3b6547af6" target="_blank" rel="noopener noreferrer">
            <img alt="Jiangnan Water Towns PK" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida/ADBb0uhznICivRI4RGn3-tlUVAENW1eyoqf3q0h1C8SEIQx4R9cEGnGw5CIKy_VWP5zu206eQ1M8tHEkSA7zgw9zq_9umEXK3gcECSX7RstXyKr3M7wU52PDk8IfXuXJiP90hIqvBIxio3fKLi655rNzubhOOsnsc1W0Fy5IuzzRG-dORcpfNvFJXtaYnmZfnXNFO56EHfU5K-bDoZlGXNCyCeMxEuzfyH-AKjarWEjHjcd9MMTrplDS4bni6FbCv-JTAweD1ptCAaKAMDI" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors">
              <span className="material-symbols-outlined text-5xl text-white bg-primary/80 p-4 rounded-full shadow-xl transform group-hover:scale-110 transition-transform">play_arrow</span>
            </div>
          </a>
          <a className="block bg-white rounded-2xl overflow-hidden card-shadow relative group cursor-pointer aspect-video-custom transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-2xl" href="https://www.xiaohongshu.com/explore/630c8dec00000000120388b9?app_platform=ios&app_version=9.8&share_from_user_hidden=true&xsec_source=app_share&type=video&xsec_token=CB733oNAKDLvtIU5grTWsYLPE0G1PHVCgFRHBIm3yB81I=&author_share=1&xhsshare=WeixinSession&shareRedId=N0s1M0hGSDk2NzUyOTgwNjY0OTc7OElN&apptime=1774046888&share_id=7dc1eb834f964ff19c99323e1b08a295" target="_blank" rel="noopener noreferrer">
            <img alt="Wukang Road" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida/ADBb0uj3yjVByd0iCjxHIQUeg_zuMvmp2L97XYlrwj3dSx3hWIWdOhPbtPwu3ml-ZbWOnJ7FxGF59ouYvBBM6l-GPcl18E7BTv2cMctNkFJQk1kg7by2KZcwUzFDdYO4BaoAfIT9nfObpXVbWijrIzN4BxK4JznUQ2-xxMNaV-k_yRIEAIwHyPvSRgYt6nFarhrq4CXNKyPamsAf7Od5620E1q72XdRwbn3BWUMWxxOiQhcjQzHXg5TuAJNwa_WFMeSEHwUnxPxrR1SGvW4" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors">
              <span className="material-symbols-outlined text-5xl text-white bg-primary/80 p-4 rounded-full shadow-xl transform group-hover:scale-110 transition-transform">play_arrow</span>
            </div>
          </a>
        </section>

        {/* Section 2: What I built */}
        <section className="bg-white rounded-2xl p-10 card-shadow border border-surface-variant/20 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="font-headline text-3xl italic text-primary">What I built</h2>
            <p className="text-on-surface-variant leading-relaxed text-lg">
              During the COVID-19 period, when inbound tourism nearly stopped, I created my&nbsp;<span style={{ fontSize: '1.125rem' }}>own content platform to </span><b style={{ fontSize: '1.125rem' }}>showcase my work</b><span style={{ fontSize: '1.125rem' }}> as a tour guide and </span><b style={{ fontSize: '1.125rem' }}>attract clients directly</b><span style={{ fontSize: '1.125rem' }}>. Instead of competing in a shrinking market, I </span><b style={{ fontSize: '1.125rem' }}>used content as a way</b><span style={{ fontSize: '1.125rem' }}> to present my storytelling style and </span><b style={{ fontSize: '1.125rem' }}>connect with potential customers</b><span style={{ fontSize: '1.125rem' }}>.</span><br />
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
            <div className="bg-white space-y-4">
              <h3 className="font-headline text-xl mb-2 flex items-center gap-3">
                <span className="text-2xl">💡</span>
                What I noticed
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                I realized that many travelers <b>struggled to make decisions</b> when planning trips. Online content often provided fragmented recommendations (“go to A”, “go to B”), but lacked direct <b>comparisons</b> between similar <b>options</b>.
              </p>
            </div>
            <div className="bg-white space-y-4">
              <h3 className="font-headline text-xl mb-2 flex items-center gap-3">
                <span className="text-2xl">🚀</span>
                What I did
              </h3>
              <div className="text-on-surface-variant leading-relaxed space-y-4">
                <p>I created <b>comparison-based travel content</b> to help users make clearer decisions. For example:</p>
                <ul className="list-disc ml-5 space-y-2">
                  <li>Comparing different observation decks in Lujiazui (Shanghai Tower, Oriental Pearl Tower, SWFC, Jin Mao Tower)</li>
                  <li>Comparing five major water towns near Shanghai</li>
                  <li>Analyzing different ways to experience the Huangpu River (public ferry vs. cruise)</li>
                </ul>
                <p>These videos focused on <b>practical experience differences</b> rather than generic recommendations.</p>
              </div>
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
                  <span className="material-symbols-outlined">newspaper</span>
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
                <img alt="Heygo Logo" className="h-10 opacity-60 grayscale hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida/ADBb0ujJeobNJ-d7w6ZmJ5Y2WGRFQ63qFHe23haZfWfKKFpnzsaQIyU-_s62BfuVrg3F-bfRwxwYRJHEJTkxsRwWnMbtKsZxjE_gqvfj7FLH0igZ1Iy4avursJ9tUvDhvCXDJlxIXVamG-jzrXcicle6AA0-RdMnFzE9knt941ZKSCnTc7bxph1ckw2QGXFECGlCRmOSw9sIW4CGsqOmIZKD7t_2suYdXFvWQzZqiTnaOAGipqhJbM7r8N3GDbHXFo_uA6EbbwXYy5UNkA" referrerPolicy="no-referrer" />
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
        <div className="flex flex-col md:flex-row justify-center items-center w-full max-w-7xl mx-auto gap-4">
          <div className="font-body text-xs tracking-widest uppercase text-zinc-400">
            Contact me: arielshj0506@gmail.com
          </div>
        </div>
      </footer>
    </div>
  );
}
