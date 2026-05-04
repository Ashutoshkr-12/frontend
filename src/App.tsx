import { useCallback, useState } from 'react';
import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { About } from './pages/About';
import { Admin } from './pages/Admin';
import { Contact } from './pages/Contact';
import { Feedback } from './pages/Feedback';
import { GetConnection } from './pages/GetConnection';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import type { PageId } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  const goPage = useCallback((page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="app">
      <div className="scanline" />
      <Nav activePage={activePage} goPage={goPage} />
      <main>
        {activePage === 'home' && <Home goPage={goPage} />}
        {activePage === 'about' && <About />}
        {activePage === 'services' && <Services goPage={goPage} />}
        {activePage === 'feedback' && <Feedback />}
        {activePage === 'getconnection' && <GetConnection />}
        {activePage === 'contact' && <Contact />}
        {activePage === 'admin' && <Admin />}
      </main>
      <Footer goPage={goPage} />
    </div>
  );
}
