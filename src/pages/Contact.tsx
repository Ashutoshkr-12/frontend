import { Divider } from '../components/Divider';
import { SectionIntro } from '../components/SectionIntro';
import { offices } from '../data/siteData';

export function Contact() {
  return (
    <div className="page active">
      <div className="compact-hero">
        <SectionIntro tag="Find Us" title={<>Our Offices <span className="grad">Across Delhi</span></>} text="Visit any of our 4 branches or reach us through phone, email, or live chat." />
      </div>
      <div className="container page-bottom">
        <div className="ch-grid">
          <div className="ch-card"><div className="ch-ico">📞</div><div className="ch-h">Call Us</div><div className="ch-info">+91-11-4567-8900</div><div className="ch-sub">Mon-Sat · 9am-8pm</div></div>
          <div className="ch-card"><div className="ch-ico">✉️</div><div className="ch-h">Email Us</div><div className="ch-info">hello@netvelocity.in</div><div className="ch-sub">Response within 4hrs</div></div>
          <div className="ch-card"><div className="ch-ico">🕐</div><div className="ch-h">Support Hours</div><div className="ch-info">24/7 Technical</div><div className="ch-sub">Billing: Mon-Sat 9-6pm</div></div>
        </div>

        <div className="map-box">
          <div className="map-grid-overlay" />
          {offices.map((office) => (
            <div className="map-pin" style={{ left: office.pin.left, top: office.pin.top }} key={office.name}>
              <div className={`pin-dot ${office.isHq ? 'hq' : 'br'}`} title={office.name} />
              <div className="pin-label">{office.isHq ? 'HQ - ' : ''}{office.name}</div>
            </div>
          ))}
          <div className="map-ncr">DELHI NCR</div>
          <div className="map-legend">
            <div className="leg-item"><div className="leg-dot hq-legend" />Headquarters</div>
            <div className="leg-item"><div className="leg-dot branch-legend" />Branch Office</div>
          </div>
        </div>

        <Divider label="OUR_OFFICES" />
        <div className="office-grid">
          {offices.map((office) => (
            <div className="office-card" key={office.name}>
              <div className="office-hdr">
                <div className="office-name">{office.name}</div>
                {office.isHq && <span className="hq-badge">HQ</span>}
              </div>
              <div className="office-addr">{office.address.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</div>
              <div className="office-ph">{office.phone}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
