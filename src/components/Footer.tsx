import type { PageId } from '../types';
import { Logo } from './Logo';

type FooterProps = {
  goPage: (page: PageId) => void;
};

export function Footer({ goPage }: FooterProps) {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>Delhi's most trusted ISP delivering fiber broadband and enterprise connectivity since 2015. 50,000+ happy customers.</p>
            <div className="footer-contact">
              <a href="tel:+911145678900">📞 +91-11-4567-8900</a>
              <a href="mailto:hello@netvelocity.in">✉️ hello@netvelocity.in</a>
              <div>📍 A-12, Connaught Place, New Delhi</div>
            </div>
            <div className="socials">
              <div className="soc">𝕏</div>
              <div className="soc">in</div>
              <div className="soc">f</div>
              <div className="soc">▶</div>
            </div>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <button onClick={() => goPage('about')}>About Us</button>
            <button onClick={() => goPage('services')}>Services</button>
            <button onClick={() => goPage('feedback')}>Reviews</button>
            <button onClick={() => goPage('contact')}>Contact</button>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <button onClick={() => goPage('services')}>Home Broadband</button>
            <button onClick={() => goPage('services')}>Leased Line</button>
            <button onClick={() => goPage('services')}>Business BB</button>
            <button onClick={() => goPage('services')}>FTTH Fiber</button>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <button>Privacy Policy</button>
            <button>Terms of Service</button>
            <button>Refund Policy</button>
            <button>Fair Usage</button>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 NetVelocity Internet Services Pvt. Ltd.</p>
          <div className="sys-status"><span className="live-dot" />All systems operational</div>
        </div>
      </div>
    </footer>
  );
}
