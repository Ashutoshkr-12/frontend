import { KeyboardEvent, useState } from 'react';
import { offices, plans } from '../data/siteData';

type AdminTab = 'dashboard' | 'services' | 'feedback' | 'leads' | 'offices' | 'media';

const tabs: Array<{ id: AdminTab; icon: string; label: string }> = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard' },
  { id: 'services', icon: '📶', label: 'Services' },
  { id: 'feedback', icon: '💬', label: 'Feedback' },
  { id: 'leads', icon: '👥', label: 'Leads' },
  { id: 'offices', icon: '🗺️', label: 'Offices' },
  { id: 'media', icon: '🖼️', label: 'Media' },
];

const leads = [
  ['Vikram Singh', '9876543210', 'vikram@gmail.com', 'Home Broadband', 'new', '03 May 2026'],
  ['Neha Gupta', '9845678901', 'neha@company.in', 'Leased Line', 'contacted', '02 May 2026'],
  ['Rajat Khanna', '9823456789', 'rajat@email.com', 'FTTH Fiber', 'new', '01 May 2026'],
  ['Anita Joshi', '9812345678', 'anita@startup.io', 'Business Broadband', 'converted', '30 Apr 2026'],
  ['Deepak Rao', '9801234567', 'deepak@gmail.com', 'Home Broadband', 'new', '29 Apr 2026'],
  ['Sunita Verma', '9790123456', 'sunita@org.com', 'Leased Line', 'contacted', '28 Apr 2026'],
];

export function Admin() {
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  function tryLogin() {
    if (password === 'admin123') {
      setLoggedIn(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  }

  function onPasswordKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') tryLogin();
  }

  if (!loggedIn) {
    return (
      <div className="page active">
        <div className="admin-login">
          <div className="login-box">
            <div className="login-ico">🔐</div>
            <h2>Admin Portal</h2>
            <p>NetVelocity Control Panel</p>
            <div className="form-row"><input className="input" type="password" placeholder="Enter password" value={password} onChange={(event) => setPassword(event.target.value)} onKeyDown={onPasswordKey} /></div>
            {loginError && <div className="login-err">Incorrect password</div>}
            <button className="btn full" onClick={tryLogin} type="button">Login →</button>
            <small>default: admin123</small>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page active">
      <div className="admin-wrap">
        <aside className="admin-sidebar">
          <div className="admin-brand">NETVELOCITY ADMIN</div>
          <div className="admin-nav">
            {tabs.map((tab) => (
              <button key={tab.id} className={`ani ${activeTab === tab.id ? 'act' : ''}`} onClick={() => setActiveTab(tab.id)} type="button">
                <span className="ani-ico">{tab.icon}</span><span>{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="admin-logout">
            <button className="ani" onClick={() => { setLoggedIn(false); setPassword(''); }} type="button"><span className="ani-ico">🚪</span><span>Logout</span></button>
          </div>
        </aside>
        <section className="admin-content">
          {activeTab === 'dashboard' && <Dashboard onViewLeads={() => setActiveTab('leads')} />}
          {activeTab === 'services' && <AdminServices />}
          {activeTab === 'feedback' && <AdminFeedback />}
          {activeTab === 'leads' && <LeadsTable full />}
          {activeTab === 'offices' && <AdminOffices />}
          {activeTab === 'media' && <AdminMedia />}
        </section>
      </div>
    </div>
  );
}

function Dashboard({ onViewLeads }: { onViewLeads: () => void }) {
  return (
    <>
      <div className="admin-title">Dashboard</div>
      <div className="a-stat-grid">
        <div className="a-stat volt-border"><div className="a-stat-ico">📶</div><div className="a-stat-val volt">4</div><div className="a-stat-lbl">Active Plans</div></div>
        <div className="a-stat azure-border"><div className="a-stat-ico">📈</div><div className="a-stat-val azure">847</div><div className="a-stat-lbl">Total Leads</div></div>
        <div className="a-stat orange-border"><div className="a-stat-ico">⏳</div><div className="a-stat-val orange">3</div><div className="a-stat-lbl">Pending Reviews</div></div>
        <div className="a-stat green-border"><div className="a-stat-ico">🗺️</div><div className="a-stat-val green">4</div><div className="a-stat-lbl">Offices</div></div>
      </div>
      <div className="a-table">
        <div className="a-table-hdr"><span>Recent Leads</span><button onClick={onViewLeads} type="button">View all →</button></div>
        <LeadsTable />
      </div>
    </>
  );
}

function LeadsTable({ full = false }: { full?: boolean }) {
  return (
    <div className={full ? 'a-table' : ''}>
      {full && <div className="admin-title table-title">Connection Leads</div>}
      <table>
        <thead><tr><th>NAME</th><th>PHONE</th>{full && <th>EMAIL</th>}<th>SERVICE</th><th>{full ? 'DATE' : 'STATUS'}</th>{!full && <th>DATE</th>}</tr></thead>
        <tbody>
          {leads.slice(0, full ? leads.length : 5).map(([name, phone, email, service, status, date]) => (
            <tr key={`${name}-${date}`}>
              <td>{name}</td><td>{phone}</td>{full && <td>{email}</td>}<td>{service}</td>
              <td>{full ? date : <span className={`sb sb-${status === 'new' ? 'new' : status === 'contacted' ? 'con' : 'conv'}`}>{status}</span>}</td>
              {!full && <td>{date}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AdminServices() {
  return (
    <>
      <div className="admin-bar"><div className="admin-title">Services</div><button className="add-btn" type="button">＋ Add Plan</button></div>
      <div className="a-srv-grid">
        {plans.map((plan) => (
          <div className="a-srv" key={plan.name}>
            <div><div className="a-srv-name">{plan.name}</div><div className="a-srv-sub">{plan.description.slice(0, 34)}{plan.featured ? ' · ⭐ Featured' : ''}</div></div>
            <div className="right-actions"><div className="a-srv-price">{plan.price.replace('/month', '/mo')}</div><div className="a-actions"><button className="icon-btn e" type="button">✏️</button><button className="icon-btn d" type="button">🗑️</button></div></div>
          </div>
        ))}
      </div>
    </>
  );
}

function AdminFeedback() {
  return (
    <>
      <div className="admin-title">Feedback Moderation <span className="pending-b">1 pending</span></div>
      <div className="fb-mod">
        {[
          ['Vikram Singh', 'Amazing speed, best decision I made switching to NetVelocity this year.', 'PENDING'],
          ['Rahul Sharma', 'Excellent service! The fiber connection is incredibly fast. Never had a disconnection...', 'APPROVED'],
          ['Priya Mehta', 'Switched from another ISP - the difference is night and day. Customer support is very...', 'APPROVED'],
          ['Sunita Kapoor', 'Best ISP in Delhi without a doubt. The leased line for my office has zero downtime...', 'APPROVED'],
        ].map(([name, text, status]) => (
          <div className="fb-mod-item" key={name}>
            <div className="fb-mod-info"><h4>{name} ⭐⭐⭐⭐⭐ <span className={status === 'PENDING' ? 'pending-b' : 'approved-b'}>{status}</span></h4><p>"{text}"</p></div>
            <div className="fb-mod-actions">{status === 'PENDING' && <button className="approve-btn y" type="button">✓ Approve</button>}<button className="approve-btn n" type="button">{status === 'PENDING' ? '✗ Reject' : '✗ Unapprove'}</button></div>
          </div>
        ))}
      </div>
    </>
  );
}

function AdminOffices() {
  return (
    <>
      <div className="admin-bar"><div className="admin-title">Offices</div><button className="add-btn" type="button">＋ Add Office</button></div>
      <div className="office-admin-grid">
        {offices.map((office) => (
          <div className="oa-card" key={office.name}>
            <div className="oa-info"><h4>{office.name} {office.isHq && <span className="hq-badge">HQ</span>}</h4><p>{office.address.replace('\n', ', ')}</p><p className="coords">{office.coords}</p></div>
            <button className="icon-btn d" type="button">🗑️</button>
          </div>
        ))}
      </div>
    </>
  );
}

function AdminMedia() {
  return (
    <>
      <div className="admin-bar"><div className="admin-title">Media Gallery</div><button className="add-btn" type="button">＋ Add Image</button></div>
      <div className="media-grid">
        {['🏢', '👥', '📡', '🔧', '＋'].map((item, index) => <div className="media-item" key={`${item}-${index}`}>{item}</div>)}
      </div>
    </>
  );
}
