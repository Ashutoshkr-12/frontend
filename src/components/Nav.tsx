import { useState } from 'react';
import type { PageId } from '../types';
import { Logo } from './Logo';

const navItems: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Plans' },
  { id: 'feedback', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
  { id: 'admin', label: 'Admin' },
];

type NavProps = {
  activePage: PageId;
  goPage: (page: PageId) => void;
};

export function Nav({ activePage, goPage }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(page: PageId) {
    goPage(page);
    setMenuOpen(false);
  }

  return (
    <nav>
      <Logo onClick={() => navigate('home')} />
      <div className="nav-links">
        {navItems.map((item) => (
          <button key={item.id} className={`nl ${activePage === item.id ? 'act' : ''}`} onClick={() => navigate(item.id)} type="button">
            {item.label}
          </button>
        ))}
      </div>
      <div className="nav-actions">
        <button className="mobile-menu-btn" onClick={() => setMenuOpen((open) => !open)} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span />
          <span />
          <span />
        </button>
        <button className="nav-cta" onClick={() => navigate('getconnection')} type="button">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
        Get Connected
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-nav-panel">
          {navItems.map((item) => (
            <button key={item.id} className={`nl ${activePage === item.id ? 'act' : ''}`} onClick={() => navigate(item.id)} type="button">
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
