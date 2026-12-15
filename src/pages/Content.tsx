import React from 'react';
import { Play } from 'lucide-react';
import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';
import PageIntro from '../components/PageIntro';

const videos = [
  { title: 'Choosing a Jiangnan water town', image: 'jiangnan.jpg', href: 'https://www.xiaohongshu.com/explore/62d93b2e000000001200cf85?app_platform=ios&app_version=9.8&share_from_user_hidden=true&xsec_source=app_share&type=video&xsec_token=CB5eLb5HFzW7jyK1hlW1QVQGUdlZX6Vy0QqV7WRJqGYWk=&author_share=1&xhsshare=WeixinSession&shareRedId=N0s1M0hGSDk2NzUyOTgwNjY0OTc7OElN&apptime=1774046894&share_id=6864968e63504bdab5d643f3b6547af6' },
  { title: 'A closer look at Wukang Road', image: 'wukang-road.jpg', href: 'https://www.xiaohongshu.com/explore/630c8dec00000000120388b9?app_platform=ios&app_version=9.8&share_from_user_hidden=true&xsec_source=app_share&type=video&xsec_token=CB733oNAKDLvtIU5grTWsYLPE0G1PHVCgFRHBIm3yB81I=&author_share=1&xhsshare=WeixinSession&shareRedId=N0s1M0hGSDk2NzUyOTgwNjY0OTc7OElN&apptime=1774046888&share_id=7dc1eb834f964ff19c99323e1b08a295' },
];

export default function Content() {
  return <div className="site-page">
    <SiteNav />
    <main className="site-main">
      <PageIntro label="Stories, places & practical choices" title="Content" subtitle="Stories that make the next place easier to choose." />
      <section className="content-opening editorial-section">
        <div className="editorial-copy">
          <p className="section-label">Xiaohongshu & Bilibili</p>
          <h2>A different way to keep travelling.</h2>
          <p>When inbound travel paused during the pandemic, I began sharing travel stories online. It was a way to show how I saw a place and to stay connected with people who were curious about it.</p>
          <p>I noticed that recommendations were everywhere, but useful comparisons were harder to find. My videos focused on the details that help someone choose: which water town suits their trip, how observation decks differ, or what a ferry offers compared with a river cruise.</p>
        </div>
        <div className="video-pair">{videos.map(video => <a href={video.href} target="_blank" rel="noopener noreferrer" className="video-story" key={video.title}><div><img src={`${import.meta.env.BASE_URL}images/${video.image}`} alt={video.title} /><span className="video-play" aria-hidden="true"><Play size={20} fill="currentColor" /></span></div><span>{video.title}</span></a>)}</div>
      </section>
      <section className="editorial-section">
        <div className="section-heading"><p className="section-label">From stories to real experiences</p><h2>People found the content. Then they joined the walks.</h2></div>
        <div className="editorial-grid three-cols">
          <article className="editorial-panel"><span className="story-stat">40,000+</span><h3>Followers</h3><p>The audience became a direct connection with travellers, bringing enquiries for customised experiences.</p></article>
          <article className="editorial-panel"><span className="story-stat">100+</span><h3>City-walk sessions</h3><p>I developed my own city-walk products and led around 100 sessions within one year, most of which were fully booked.</p></article>
          <article className="editorial-panel"><span className="story-stat story-stat-text">In the press</span><h3>Liberation Daily & Xinmin Weekly</h3><p>I was interviewed about the recovery of domestic and international tourism.</p></article>
        </div>
      </section>
      <section className="editorial-section virtual-story">
        <div className="editorial-copy"><p className="section-label">Heygo · Live virtual tours</p><h2>A shared walk, from anywhere.</h2><p>For people who could not travel, I experimented with live virtual tours: walking, talking, and responding to questions in real time. I also delivered customised virtual experiences for corporate clients.</p></div>
        <div className="virtual-results"><div><strong>50+</strong><span>live sessions hosted</span></div><div><strong>120k+</strong><span>viewers reached</span></div></div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
