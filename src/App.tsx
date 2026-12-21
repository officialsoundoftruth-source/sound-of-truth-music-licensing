import { useEffect, useMemo, useState } from "react";
import { AudioLines, ArrowRight, BadgeCheck, Disc3, Film, Headphones, Menu, Mic2, Music2, Search, ShieldCheck, SlidersHorizontal, Sparkles, X } from "lucide-react";
import type { Track } from "./types";

const demoTracks: Track[] = [
  { id: "demo-1", slug: "poison-mind", title: "POISON MIND", artist_name: "Sound Of Truth", description: "A powerful, uncompromising track with a dark, driving energy.", genre: "Hip-Hop", mood: "Intense", bpm: 116, language: "English", preview_object_key: null, cover_object_key: null },
  { id: "demo-2", slug: "the-face-behind-the-words", title: "THE FACE BEHIND THE WORDS", artist_name: "Sound Of Truth", description: "A real-life message shaped into an energetic Afro-Caribbean sound.", genre: "Afro-Caribbean", mood: "Powerful", bpm: null, language: "English", preview_object_key: null, cover_object_key: null },
  { id: "demo-3", slug: "no-ownership-over-us", title: "NO OWNERSHIP OVER US", artist_name: "Sound Of Truth", description: "A statement about freedom, dignity and human independence.", genre: "Hip-Hop", mood: "Defiant", bpm: 116, language: "English", preview_object_key: null, cover_object_key: null }
];

const categories = [
    { icon: Film, title: "Film & Television", copy: "Music for films, series, documentaries and trailers." },
    { icon: Mic2, title: "Live Performance", copy: "Licensing for singers, concerts, theatre and musicals." },
    { icon: Disc3, title: "Recording & Remix", copy: "Permission for covers, remixes and new commercial recordings." },
    { icon: AudioLines, title: "Advertising & Games", copy: "Music for campaigns, brands, games and digital media." }
];

export default function App() {const [tracks, setTracks] = useState<Track[]>(demoTracks);
const [query, setQuery] = useState("");

]  const [menuOpen, setMenuOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState<"loading" | "online" | "demo">("loading");

  useEffect(() => {
    fetch("/api/tracks")
      .then(async (r) => {
        if (!r.ok) throw new Error("API unavailable");
        const data = await r.json() as { tracks?: Track[] };
        if (data.tracks) setTracks(data.tracks);
        setApiStatus("online");
      })
      .catch(() => setApiStatus("demo"));
  }, []);

  const filteredTracks = useMemo(() => {
    const q = query.toLowerCase().trim();
    return tracks.filter(t => !q || [t.title, t.genre, t.mood, t.description].some(v => (v || "").toLowerCase().includes(q)));
  }, [tracks, query]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Sound Of Truth home">
          <span className="brand-mark"><AudioLines size={22} /></span>
          <span><strong>SOUND OF TRUTH</strong><small>MUSIC LICENSING</small></span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#catalog" onClick={() => setMenuOpen(false)}>Music Catalog</a>
          <a href="#licensing" onClick={() => setMenuOpen(false)}>Licensing</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="mailto:licensing@soundoftruth.com?subject=Licensing%20enquiry">Business Enquiry <ArrowRight size={15}/></a>
        </nav>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> INDEPENDENT MUSIC. PROFESSIONAL LICENSING.</div>
            <h1>Music with a message.<br/><em>Licensed for your vision.</em></h1>
            <p className="hero-text">Discover original music by Sound Of Truth for film, television, advertising, games, live performance and creative projects worldwide.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#catalog">Explore the catalog <ArrowRight size={17}/></a>
              <a className="button button-secondary" href="#licensing">Explore licensing</a>
            </div>
            <div className="hero-proof"><span><ShieldCheck size={16}/> Direct licensing</span><span><BadgeCheck size={16}/> Rights reviewed</span><span><Headphones size={16}/> Preview the music</span></div>
          </div>
          <div className="hero-art">
            <div className="art-glow"/>
            <div className="record"><div className="record-label"><AudioLines size={38}/><span>SOUND<br/>OF TRUTH</span></div></div>
            <div className="art-caption"><span>ORIGINAL MUSIC CATALOG</span><strong>Discover. License. Create.</strong></div>
          </div>
        </section>

        <section className="trust-strip">
          <div><strong>01</strong><span>Discover original music</span></div>
          <div><strong>02</strong><span>Choose your usage</span></div>
          <div><strong>03</strong><span>Request the right license</span></div>
          <div><strong>04</strong><span>Create with confidence</span></div>
        </section>

        <section className="section catalog-section" id="catalog">
          <div className="section-heading">
            <div><div className="eyebrow">THE SOUND OF TRUTH COLLECTION</div><h2>Find the sound<br/><em>for your next project.</em></h2></div>
            <p>Explore music created for stories, performances and productions that deserve an original sound.</p>
          </div>
          <div className="catalog-tools">
            <label className="searchbox"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tracks, genres or moods..." /></label>
            <span className="catalog-count"><SlidersHorizontal size={15}/> {filteredTracks.length} tracks</span>
          </div>
          <div className="track-grid">
            {filteredTracks.map((track, i) => (
              <article className="track-card" key={track.id}>
                <div className={`track-art art-${i % 3}`}><div className="track-art-lines"/><span>SOUND<br/>OF TRUTH</span><small>ORIGINAL MUSIC</small></div>
                <div className="track-info">
                  <div className="track-meta"><span>{track.genre || "Original Music"}</span><span>{track.bpm ? `${track.bpm} BPM` : "Licensing available"}</span></div>
                  <h3>{track.title}</h3>
                  <p>{track.description || "Original music by Sound Of Truth."}</p>
                  <div className="track-bottom"><span>{track.artist_name}</span><a href={`mailto:licensing@soundoftruth.com?subject=${encodeURIComponent(`License enquiry: ${track.title}`)}`}>License enquiry <ArrowRight size={14}/></a></div>
                </div>
              </article>
            ))}
          </div>
          {filteredTracks.length === 0 && <div className="empty-state">No tracks match that search. Try another title, genre or mood.</div>}
          <p className="catalog-note">Catalog preview: demonstration entries are shown until your cleared tracks are added to the database.</p>
        </section>

        <section className="section licensing-section" id="licensing">
          <div className="section-heading">
            <div><div className="eyebrow">ONE CATALOG. MANY POSSIBILITIES.</div><h2>Find the right<br/><em>way to use the music.</em></h2></div>
            <p>Licenses are matched to the project, audience, territory, duration and rights required.</p>
          </div>
          <div className="category-grid">
            {categories.map(({icon: Icon, title, copy}) => <article className="category-card" key={title}><span className="category-icon"><Icon size={22}/></span><h3>{title}</h3><p>{copy}</p><a href={`mailto:licensing@soundoftruth.com?subject=${encodeURIComponent(title + " licensing enquiry")}`}>Discuss a license <ArrowRight size={15}/></a></article>)}
          </div>
          <div className="custom-license"><div><Sparkles size={20}/><span>Have a larger or unusual project?</span></div><p>Request a custom license for exclusive use, adaptations, major campaigns or special commercial arrangements.</p><a className="button button-primary" href="mailto:licensing@soundoftruth.com?subject=Custom%20license%20request">Request a custom license <ArrowRight size={16}/></a></div>
        </section>

        <section className="rights-band" id="about">
          <div className="rights-icon"><ShieldCheck size={30}/></div>
          <div><div className="eyebrow">CLEAR TERMS. RESPECT FOR THE ORIGINAL WORK.</div><h2>Use the music.<br/><em>Respect its origins.</em></h2><p>Every commercial use, adaptation and new recording must be covered by the appropriate written permission. Rights and royalty terms are confirmed for each project before a license is issued.</p></div>
        </section>

        <section className="contact-section">
          <div className="eyebrow">LET'S MAKE SOMETHING MATTER</div>
          <h2>Have a project in mind?</h2>
          <p>Tell us what you are creating and how you want to use the music.</p>
          <a className="button button-primary" href="mailto:licensing@soundoftruth.com?subject=Music%20licensing%20enquiry">Contact Sound Of Truth <ArrowRight size={17}/></a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#"><span className="brand-mark"><AudioLines size={20}/></span><span><strong>SOUND OF TRUTH</strong><small>MUSIC LICENSING</small></span></a>
        <span>© {new Date().getFullYear()} Sound Of Truth. All rights reserved.</span>
        <span className={`api-status ${apiStatus}`}><i/> {apiStatus === "online" ? "Catalog service connected" : apiStatus === "demo" ? "Preview mode" : "Connecting"}</span>
      </footer>
    </div>
  );
}
