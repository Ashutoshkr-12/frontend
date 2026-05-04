import { ReviewCard } from '../components/ReviewCard';
import { SectionIntro } from '../components/SectionIntro';
import { ServiceCard } from '../components/ServiceCard';
import { Tag } from '../components/Tag';
import { features, plans, reviews, stats } from '../data/siteData';
import type { PageId } from '../types';

type PageProps = {
  goPage: (page: PageId) => void;
};

export function Home({ goPage }: PageProps) {
  return (
    <div className="page active">
      <section className="hero">
        <div className="hero-bg"><div className="hero-grid" /><div className="hero-glow" /></div>
        <div className="container hero-inner">
          <Tag live>Live in 450+ Delhi localities</Tag>
          <h1>Internet That<br /><span className="grad">Never Slows</span><br /><span className="soft-text">Down.</span></h1>
          <p>Fiber broadband, leased lines & enterprise connectivity across Delhi NCR. Plans from <b>₹499/month</b> with 99.9% uptime guaranteed.</p>
          <div className="hero-btns">
            <button className="btn" onClick={() => goPage('getconnection')} type="button">⚡ Get Connection Now</button>
            <button className="btn-g" onClick={() => goPage('services')} type="button">See All Plans →</button>
          </div>
          <div className="stat-strip">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-ico">{stat.icon}</div>
                <div className="stat-val">{stat.value}</div>
                <div className="stat-lbl">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container page-bottom">
        <SectionIntro tag="Why NetVelocity" title={<>Built for Delhi's <span className="grad">Pace of Life</span></>} text="Reliable, fast and always-on internet for every home and business." />
        <div className="feat-grid">
          {features.map((feature) => (
            <div className="feat" key={feature.title}>
              <div className="feat-ico">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>

        <SectionIntro tag="Popular Plans" title={<>Simple, Transparent <span className="grad">Pricing</span></>} />
        <div className="grid3 plans-preview">
          {plans.filter((plan) => plan.featured || plan.name === 'FTTH Fiber').map((plan) => (
            <ServiceCard key={plan.name} plan={plan} onSelect={() => goPage('getconnection')} />
          ))}
        </div>

        <div className="speed-panel">
          <div className="speed-copy">
            <Tag>Speed Test Results</Tag>
            <h2 className="section-h">Experience True <span className="grad">1 Gbps</span> Fiber</h2>
            <p className="muted">Symmetric gigabit speeds with enterprise reliability. Zero throttling. Pure fiber to your door.</p>
            <div className="speed-nums">
              <div className="speed-box"><div className="speed-val volt">↑ 940</div><div className="speed-lbl">MBPS UPLOAD</div></div>
              <div className="speed-box"><div className="speed-val azure">↓ 980</div><div className="speed-lbl">MBPS DOWNLOAD</div></div>
              <div className="speed-box"><div className="speed-val green">3ms</div><div className="speed-lbl">LATENCY</div></div>
            </div>
            <button className="btn speed-btn" onClick={() => goPage('getconnection')} type="button">⚡ Get This Speed</button>
          </div>
          <svg className="radar-svg" width="160" height="160" viewBox="0 0 160 160" fill="none" aria-hidden="true">
            <circle cx="80" cy="80" r="72" stroke="rgba(179,255,0,0.15)" strokeWidth="1.5" />
            <circle cx="80" cy="80" r="50" stroke="rgba(179,255,0,0.12)" strokeWidth="1.5" />
            <circle cx="80" cy="80" r="28" fill="rgba(179,255,0,0.08)" stroke="rgba(179,255,0,0.3)" strokeWidth="1.5" />
            <circle cx="80" cy="80" r="5" fill="#0a8f5a" />
            {[8, 28, 80, 132, 152].map((pos) => null)}
            <line x1="80" y1="8" x2="80" y2="52" stroke="#0a8f5a" strokeWidth="2" strokeLinecap="round" />
            <line x1="132" y1="28" x2="104" y2="56" stroke="#0a8f5a" strokeWidth="2" strokeLinecap="round" />
            <line x1="152" y1="80" x2="108" y2="80" stroke="#0a8f5a" strokeWidth="2" strokeLinecap="round" />
            <line x1="132" y1="132" x2="104" y2="104" stroke="#0a8f5a" strokeWidth="2" strokeLinecap="round" />
            <line x1="80" y1="152" x2="80" y2="108" stroke="#0a8f5a" strokeWidth="2" strokeLinecap="round" />
            <line x1="28" y1="132" x2="56" y2="104" stroke="#0a8f5a" strokeWidth="2" strokeLinecap="round" />
            <line x1="8" y1="80" x2="52" y2="80" stroke="#0a8f5a" strokeWidth="2" strokeLinecap="round" />
            <line x1="28" y1="28" x2="56" y2="56" stroke="#0a8f5a" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        <SectionIntro tag="Verified Reviews" centered={false} title={<>50,000+ Happy <span className="grad">Customers</span></>} />
        <div className="grid3 review-preview">
          {reviews.slice(0, 3).map((review) => <ReviewCard key={review.name} review={review} />)}
        </div>

        <div className="cta-block">
          <Tag>Ready to Switch?</Tag>
          <h2 className="section-h">Join Delhi's Fastest<br /><span className="grad">Growing Network</span></h2>
          <p className="muted">Free installation. No hidden charges. Cancel anytime. Our team installs within 24 hours.</p>
          <div className="center-actions">
            <button className="btn" onClick={() => goPage('getconnection')} type="button">⚡ Get Connection Today</button>
            <button className="btn-g" onClick={() => goPage('contact')} type="button">Talk to Sales Team</button>
          </div>
        </div>
      </div>
    </div>
  );
}
