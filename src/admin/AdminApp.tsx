import { useState } from 'react';

const sections = ['Dashboard', 'Music catalog', 'Licenses', 'Rights & royalties', 'Customers', 'Settings'];

export default function AdminApp() {
  const [section, setSection] = useState('Dashboard');

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">SOUND OF TRUTH<span>MUSIC LICENSING</span></div>
        <p className="admin-label">OWNER WORKSPACE</p>
        {sections.map(item => (
          <button key={item} className={section === item ? 'active' : ''} onClick={() => setSection(item)}>
            {item}
          </button>
        ))}
        <p className="admin-preview">ADMIN INTERFACE PREVIEW</p>
      </aside>

      <main className="admin-main">
        <header>
          <div><small>OWNER CONTROL CENTER</small><h1>{section}</h1></div>
          <span className="admin-status">Development preview</span>
        </header>

        {section === 'Dashboard' && <>
          <div className="admin-welcome">
            <h2>Your music. Your rights. Your decisions.</h2>
            <p>Manage your independent music licensing business from one central workspace.</p>
          </div>
          <div className="admin-cards">
            {[
              ['Music catalog', 'Manage MP3, WAV and FLAC tracks'],
              ['License requests', 'Review commercial licensing requests'],
              ['Rights & royalties', 'Manage ownership and royalty terms'],
              ['Customers', 'Manage optional customer accounts']
            ].map(([title, description]) => (
              <button className="admin-card" key={title} onClick={() => setSection(title === 'License requests' ? 'Licenses' : title)}>
                <h3>{title}</h3><p>{description}</p><span>Open section →</span>
              </button>
            ))}
          </div>
        </>}

        {section !== 'Dashboard' && (
          <div className="admin-panel">
            <h2>{section}</h2>
            <p>This workspace is prepared for the {section.toLowerCase()} module.</p>
            <p>Its secure database connection and owner permissions will be implemented in the next development stages.</p>
          </div>
        )}

        <footer>SOUND OF TRUTH MUSIC LICENSING · OWNER WORKSPACE</footer>
      </main>
    </div>
  );
}
