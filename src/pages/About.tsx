import { Divider } from '../components/Divider';
import { Tag } from '../components/Tag';
import { timeline } from '../data/siteData';

export function About() {
  return (
    <div className="page active">
      <div className="page-hero">
        <div className="page-hero-glow" />
        <div className="page-hero-content">
          <Tag>Our Story</Tag>
          <h1>Connecting <span className="grad">Delhi</span><br />Since 2015</h1>
          <p className="muted">Born in a South Delhi garage, NetVelocity has grown into the capital's most trusted ISP - serving 50,000+ customers across all 11 districts.</p>
        </div>
      </div>
      <div className="container page-bottom">
        <div className="mv-grid">
          <div className="mv-card m"><div className="mv-ico">🎯</div><h3 className="mv-h">Our Mission</h3><p className="muted">To provide every Delhi resident and business with fast, reliable, and affordable internet - eliminating the digital divide and enabling the capital to reach its full potential in the digital economy.</p></div>
          <div className="mv-card v"><div className="mv-ico">👁️</div><h3 className="mv-h">Our Vision</h3><p className="muted">To be the backbone of Delhi's digital infrastructure by 2030 - connecting 5 million households with gigabit fiber and powering the businesses that drive India's startup ecosystem forward.</p></div>
        </div>
        <div className="founder-row">
          <div className="founder-img"><div className="f-initials">RK</div><div className="f-lbl">// founder_photo.jpg</div></div>
          <div>
            <Tag>Leadership</Tag>
            <h2>Rajesh Kumar</h2>
            <p className="mono-highlight">Founder & CEO, NetVelocity</p>
            <p className="muted">A telecom engineer by training and entrepreneur by passion, Rajesh started NetVelocity with a belief: Delhi deserved better internet. Under his leadership the company grew from a 3-person startup to 200+ employees serving 50,000+ customers.</p>
            <blockquote>"Fast internet isn't a luxury - it's infrastructure. We're building it for everyone."</blockquote>
          </div>
        </div>
        <Divider label="COMPANY_JOURNEY" />
        <div className="tl-list">
          {timeline.map(([year, title, text]) => (
            <div className="tl-item" key={year}>
              <div className="tl-year">{year}</div>
              <div className="tl-title">{title}</div>
              <div className="tl-text">{text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
