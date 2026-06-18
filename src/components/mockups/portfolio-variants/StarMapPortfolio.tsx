/**
 * StarMapPortfolio — edit CONTENT / VIDEO_EMBEDS / SOCIAL_EMBEDS at the top.
 * Images: click any grey + box in the preview — they now PERSIST across refreshes.
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import { Home, User, TrendingUp, Globe, Layers, Building2, Anchor, Play, Users, Mail } from 'lucide-react';
// @ts-ignore — react-simple-maps ships without declaration files
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';

const UW = 6800;
const UH = 5200;

// ─── CONTENT ─────────────────────────────────────────────────────────────────
const CONTENT = {
  name: 'Moustafa\nAl-Etreby',
  title: 'Digital Marketing Manager',
  tagline: '200% sales growth · +4,400% ROMI · 87% CPA reduction',
  headline: 'From paid media to profitable growth - across 14 markets, and over 11 years of experience across marketing and related roles.',
  subTagline: 'Now based in Somerset. Open to UK-wide and remote roles.',
  bio:
    'Marketing expert with **hands-on experience scaling acquisition across multiple international markets**. ' +
    'I manage multi-channel campaigns with full responsibility for **strategy, budget, and results** — ' +
    'capturing high-intent demand, building measurement frameworks, and aligning paid media with ' +
    'SEO, CRM, and commercial objectives for **consistent, profitable growth**.',
  education: [
    { degree: 'BSc Special Astronomy (Physics & Mathematics)', school: 'Al Azhar University - Graduated top of class', note: 'The analytical foundation behind my approach to data, measurement, and performance marketing.' },
    { degree: 'CIM Level 6, UK', school: 'Chartered Institute of Marketing', note: 'Commercial Intelligence (Distinction) · Strategy and Planning (Pass)' },
  ],
  markets: 'UK · France · Germany · UAE · Saudi Arabia · Qatar · Iraq · Ghana · Egypt · Malaysia · Turkey · China · USA · Tanzania',
  email: 'moustafa.aletreby@gmail.com',
  phone: '+44 7931 884351',
  location: 'Yeovil, Somerset — open to hybrid and remote roles across the UK',
  linkedin: 'https://www.linkedin.com/in/moustafaaletreby/',

  stats: [
    { value: '+4,400%', label: 'ROMI in one year',                org: 'ASRS Ltd',         flags: [{ code: 'gb', name: 'UK' }] },
    { value: '200%',    label: 'Sales growth',                    org: 'blu / Swissblu',   flags: [{ code: 'ae', name: 'UAE' }, { code: 'sa', name: 'KSA' }, { code: 'qa', name: 'Qatar' }, { code: 'gb', name: 'UK' }, { code: 'de', name: 'DE' }] },
    { value: '87%',     label: 'CPA reduction',                   org: 'blu / OLM',        flags: [{ code: 'ae', name: 'UAE' }, { code: 'sa', name: 'KSA' }, { code: 'qa', name: 'Qatar' }, { code: 'gb', name: 'UK' }, { code: 'de', name: 'DE' }] },
    { value: '#1',      label: 'Google SEO rankings',             org: 'ASRS Ltd',         flags: [{ code: 'gb', name: 'UK' }] },
    { value: '23%',     label: 'More closed deals',               org: 'VAAL Real Estate', flags: [{ code: 'gh', name: 'Ghana' }] },
    { value: '1st',     label: 'Egyptian documentary on Netflix', org: 'Lift Like a Girl', subtitle: 'Led end-to-end digital campaign - from zero to Netflix launch.', flags: [{ code: 'eg', name: 'Egypt' }] },
  ],

  certs: [
    { label: 'CIM Level 6',                org: 'Chartered Institute of Marketing', sk: 'cert_cim',                   },
    { label: 'Google Ads Certified',       org: 'Google',                           sk: 'cert_google', filledBg: '#fff' },
    { label: 'Meta Blueprint',             org: 'Meta',                             sk: 'cert_meta',   filledBg: '#fff' },
    { label: 'Digital Marketing',          org: 'Univ. of Illinois / Coursera',     sk: 'cert_coursera',              },
    { label: 'Google Ads Apps Certified',  org: 'Google',                           sk: 'cert_ga4',     filledBg: '#fff' },
  ],

  asrs: {
    company: 'ASRS Ltd (Structural Repairs)',
    role: 'Marketing Manager',
    period: 'June 2023 – Sept 2025',
    bullets: [
      'Achieved **+4,400% ROMI** across all digital marketing activity within one year.',
      'Built the company\'s **entire digital ecosystem from scratch** — strategy, website content, Google Ads, SEO, CRM, reporting, and all marketing collateral. Not just campaigns: a functioning marketing operation.',
      'Secured **#1 Google rankings** for all priority service and location keywords.',
      'Generated **high-quality B2B leads via LinkedIn** — councils, structural engineers, property managers, insurers, and loss adjusters.',
      'Built and managed the company\'s **first CRM system** — improving lead tracking, pipeline visibility, and reporting accuracy across the full department.',
    ],
    quote: { text: 'Mate, I have no idea what you\'re doing — but whatever it is, keep doing it.', attribution: '— Colleague, ASRS Ltd (after month one, responding to a surge in inbound leads)' },
  },

  global: [
    {
      name: 'blu / Swissblu',
      stats: '200% sales growth · 87% CPA reduction',
      meta: 'UAE, KSA, Qatar, UK, Germany · 2017–2019',
      role: 'Managed all digital campaigns end-to-end — strategy, media buying, creative briefing, audience targeting, and performance optimisation across social and search. Developed the structured optimisation strategy that delivered the CPA reduction and sales growth.',
    },
    {
      name: 'Lift Like a Girl',
      url: 'https://www.liftlikeagirlfilm.com/',
      stats: '1st Egyptian documentary on Netflix',
      meta: 'Egypt · 2019',
      role: 'Led the full end-to-end digital campaign from pre-launch through to Netflix release — content strategy, paid social, community management, and press amplification.',
    },
  ],

  realestate: {
    heading: 'Real Estate Campaigns',
    projects: 'EMAAR · DAMAC · Palm Hills · Hyde Park · Dubai Hills · SLS Dubai · Marquise Square (Burj Khalifa district)',
    meta: 'Dubai, Egypt, GCC · 2015–2019 · Audience: GCC – Europe – Egypt',
    role: 'Managed campaigns end-to-end: audience research, creative direction, media buying across Meta and Google, lead generation, reporting, and optimisation. Full ownership across all accounts.',
  },

  reviews: [
    {
      text: "I highly recommend hiring Moustafa as I believe he is a great asset who can add value to digital marketing teams at any organization. His thorough understanding of digital marketing in general - and social media marketing in specific -, his reliability and his open-mind qualify him to design and to drive effective digital marketing campaigns and to achieve great results.",
      name: 'A. Menshawy',
      title: 'Head of Commercial Operations',
      company: 'Germany',
    },
    {
      text: "I worked with Moustafa for more than three years. Not only he was always willing to accept responsibilities, but also was very proactive and had the talent of capitalizing on business opportunities. He was customer oriented and our clients were pleased by working with him. Moustafa is a great asset for any business he joins!",
      name: 'Rania Hammad',
      title: 'Chief Operating Officer',
      company: 'OneCard',
    },
    {
      text: "Mr Mostafa is very conscientious. He has very good organization skills and follows tasks through to completion. He is creative and of valuable assistant. I therefore recommend him.",
      name: 'Marwa Abdelaziz Ghoniem',
      title: 'Business English & Conversation Instructor',
      company: '',
    },
    {
      text: "Mate, I have no idea what you're doing — but whatever it is, keep doing it.",
      name: 'Colleague',
      title: 'ASRS Ltd',
      company: 'After month one, responding to a surge in inbound leads',
    },
  ],
};

// ─── VIDEO EMBEDS ─────────────────────────────────────────────────────────────
const VIDEO_EMBEDS = [
  { src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', label: 'Campaign Video 1 — replace this link' },
  { src: 'https://www.youtube.com/embed/jNQXAC9IVRw', label: 'Campaign Video 2 — replace this link' },
];

// ─── REAL ESTATE VIDEO EMBEDS (Facebook posts) ───────────────────────────────
const VIDEO_EMBEDS_RE: { src: string; label: string; isFb?: boolean }[] = [
  { src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2F100618278584417%2Fposts%2F252977463348497&show_text=false&width=500', label: 'Campaign Video 1', isFb: true },
  { src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2F100063793010010%2Fposts%2F296652525647657%2F&show_text=false&width=500', label: 'Campaign Video 2', isFb: true },
  { src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2F100063793010010%2Fposts%2F252983913347852%2F&show_text=false&width=500', label: 'Campaign Video 3', isFb: true },
];

// ─── SOCIAL EMBEDS ────────────────────────────────────────────────────────────
const SOCIAL_EMBEDS: { type: string; url: string; label: string }[] = [
  { type: 'instagram', url: 'https://www.instagram.com/p/YOUR_POST_ID/', label: 'Instagram Post 1' },
  { type: 'instagram', url: 'https://www.instagram.com/p/YOUR_POST_ID_2/', label: 'Instagram Post 2' },
  { type: 'linkedin',  url: 'https://www.linkedin.com/posts/moustafaaletreby', label: 'LinkedIn Post' },
  { type: 'tiktok',    url: 'https://www.tiktok.com/@account/video/ID', label: 'TikTok Campaign' },
];

// ─── IMAGES ───────────────────────────────────────────────────────────────────
const IMAGES = {
  universe: '/__mockup/images/hero-milkyway.png',
  nebula:   '/__mockup/images/nebula-detail.png',
  aurora:   '/__mockup/images/s2-aurora.png',
  somerset: '/__mockup/images/glastonbury-tor.png',
  oak:      '/__mockup/images/s6-oak.png',
  cosmos:   '/__mockup/images/hero-cosmos.png',
  unLogo:   '/__mockup/images/undrr_logo.png',
  bluLogo:  '/__mockup/images/blu_logo.png',
};

// ─── WORLD MAP DATA ───────────────────────────────────────────────────────────
// ISO 3166-1 numeric codes → country display name + client list
const WORLD_MARKET_DATA: Record<string, { name: string; clients: string[] }> = {
  '826': { name: 'United Kingdom',  clients: ['ASRS Ltd', "Vicky's Beauty Box (content & offline collateral)"] },
  '784': { name: 'UAE',             clients: ['blu / Swissblu', 'Dental Centre Dubai', 'DAMAC', 'EMAAR', 'Dubai Creek', 'Marquise Square (Burj Khalifa)', 'SLS Dubai', 'Dubai Hills', 'Bloom Towers'] },
  '682': { name: 'Saudi Arabia',    clients: ['blu / Swissblu', 'OneCard', '(Digital Agencies) — Khaled Alajmi Digital Presence', 'Medical Sector', 'The Meat Shop', 'Rare Market', 'Asmak Al Zaitoun', 'Osman Baik', 'Bike Lane', 'Kathef', 'LA Chocolate Bar', 'Crownberry', 'Special Loaf', 'Al Asmak Al Saudia', 'Cavalli Caffee', 'Marvella Community', 'Samref', 'Yasref'] },
  '634': { name: 'Qatar',           clients: ['blu / Swissblu', 'OneCard'] },
  '414': { name: 'Kuwait',          clients: ['OneCard'] },
  '48':  { name: 'Bahrain',         clients: ['OneCard'] },
  '512': { name: 'Oman',            clients: ['OneCard'] },
  '368': { name: 'Iraq',            clients: ['OneCard'] },
  '288': { name: 'Ghana',           clients: ['VAAL Real Estate (+23% closed deals in 6 months)'] },
  '818': { name: 'Egypt',           clients: ['Lift Like a Girl (Netflix — 1st Egyptian documentary)', 'UNDRR Arab States', 'Jobadge', 'Yallaforma', 'Xclusives Card', 'SARAI', 'Art City', 'Red Sea Diving College', 'UN Info Centre Cairo', 'Palm Hills', 'Hyde Park', 'Macknmall'] },
  '458': { name: 'Malaysia',        clients: ['OneCard'] },
  '792': { name: 'Turkey',          clients: ['VAAL Real Estate'] },
  '156': { name: 'China',           clients: ['OneCard'] },
  '840': { name: 'USA',             clients: ['Egypt 7000'] },
  '834': { name: 'Tanzania',        clients: ['Safaya', 'Shanga Paje', 'Canary Hotels & SPA', 'Zanzibar Seawalk'] },
  '434': { name: 'Libya',           clients: ['OneCard'] },
  '788': { name: 'Tunisia',         clients: ['OneCard'] },
  '12':  { name: 'Algeria',         clients: ['OneCard'] },
  '504': { name: 'Morocco',         clients: ['OneCard'] },
  '276': { name: 'Germany',         clients: ['blu / Swissblu'] },
};
const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// ─── SECTIONS (10 nodes) ──────────────────────────────────────────────────────
const SECTIONS = [
  { id: 'hero',        label: 'Home',        Icon: Home,       nx: 3400, ny: 2200, pw: 1220, ph: 820,  targetScale: 0.9,  accent: '#60a5fa', bg: 'rgba(2,8,23,0.93)'    },
  { id: 'about',       label: 'About',       Icon: User,       nx:  700, ny:  820, pw: 1080, ph: 780,  targetScale: 1.0,  accent: '#34d399', bg: 'rgba(4,47,30,0.93)'   },
  { id: 'results',     label: 'Results',     Icon: TrendingUp, nx: 6000, ny:  860, pw: 1260, ph: 820,  targetScale: 0.95, accent: '#a78bfa', bg: 'rgba(10,5,30,0.93)'   },
  { id: 'asrs',        label: 'UK Work',     Icon: Globe,      nx:  700, ny: 2760, pw: 1160, ph: 760,  targetScale: 0.93, accent: '#38bdf8', bg: 'rgba(2,15,30,0.93)'   },
  { id: 'global',      label: 'Global',      Icon: Layers,     nx: 6000, ny: 2760, pw: 1160, ph: 760,  targetScale: 0.93, accent: '#f472b6', bg: 'rgba(30,5,20,0.93)'   },
  { id: 'realestate',  label: 'Real Estate', Icon: Building2,  nx: 6000, ny: 4260, pw: 1160, ph: 880,  targetScale: 0.93, accent: '#fb923c', bg: 'rgba(25,10,2,0.93)'   },
  { id: 'un',          label: 'UN/NGO',      Icon: Anchor,     nx:  700, ny: 4260, pw: 1080, ph: 820,  targetScale: 0.98, accent: '#4ade80', bg: 'rgba(0,20,8,0.93)'    },
  { id: 'video',       label: 'Reviews',     Icon: Play,       nx: 3400, ny: 3400, pw: 1140, ph: 860,  targetScale: 0.95, accent: '#fb7185', bg: 'rgba(30,2,12,0.93)'   },
  { id: 'clients',     label: 'Clients',     Icon: Users,      nx: 2000, ny: 4400, pw: 1080, ph: 700,  targetScale: 1.0,  accent: '#fbbf24', bg: 'rgba(25,18,0,0.93)'   },
  { id: 'contact',     label: 'Contact',     Icon: Mail,       nx: 4800, ny: 4400, pw:  980, ph: 660,  targetScale: 1.05, accent: '#e879f9', bg: 'rgba(20,2,25,0.93)'   },
] as const;

type Section = typeof SECTIONS[number];

const CONNECTIONS: [string, string][] = [
  ['hero','about'],['hero','results'],['hero','asrs'],['hero','global'],['hero','video'],
  ['about','asrs'],['results','global'],
  ['asrs','un'],['global','realestate'],
  ['un','clients'],['realestate','video'],
  ['video','clients'],['clients','contact'],['contact','about'],
];

const FLOAT_OBJECTS = [
  { src: IMAGES.aurora,   x: 4400, y: 1300, w: 360, h: 220, rot: -4, op: 0.85, border: '#60a5fa', round: false },
  { src: IMAGES.somerset, x: 1600, y:  340, w: 310, h: 195, rot:  3, op: 0.88, border: '#34d399', round: false },
  { src: IMAGES.nebula,   x: 6450, y:  200, w: 300, h: 300, rot:  0, op: 0.78, border: '#a78bfa', round: true  },
  { src: IMAGES.oak,      x: 1640, y: 2120, w: 330, h: 200, rot: -3, op: 0.85, border: '#38bdf8', round: false },
  { src: IMAGES.cosmos,   x: 6450, y: 2120, w: 300, h: 300, rot:  0, op: 0.78, border: '#f472b6', round: true  },
  { src: IMAGES.aurora,   x:  180, y: 4050, w: 320, h: 200, rot:  5, op: 0.78, border: '#4ade80', round: false },
  { src: IMAGES.somerset, x: 6450, y: 3900, w: 290, h: 180, rot: -5, op: 0.80, border: '#fb923c', round: false },
  { src: IMAGES.oak,      x: 3800, y: 3000, w: 300, h: 190, rot:  4, op: 0.75, border: '#fb7185', round: false },
];

// ─── FLAG SVGs ────────────────────────────────────────────────────────────────
function FlagSVG({ code, name }: { code: string; name: string }) {
  const s: React.CSSProperties = { display: 'block', height: 13, width: 'auto', borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,.5)', flexShrink: 0 };
  const w: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 4, color: 'rgba(255,255,255,.58)', fontSize: 10.5 };
  const flags: Record<string, React.ReactElement> = {
    gb: <svg style={s} viewBox="0 0 60 30"><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="white" strokeWidth="8"/><path d="M0,0L60,30M60,0L0,30" stroke="#C8102E" strokeWidth="5"/><path d="M30,0V30M0,15H60" stroke="white" strokeWidth="12"/><path d="M30,0V30M0,15H60" stroke="#C8102E" strokeWidth="7"/></svg>,
    ae: <svg style={s} viewBox="0 0 60 30"><rect width="60" height="10" fill="#00732F"/><rect y="10" width="60" height="10" fill="white"/><rect y="20" width="60" height="10" fill="black"/><rect width="20" height="30" fill="#EF3340"/></svg>,
    sa: <svg style={s} viewBox="0 0 60 30"><rect width="60" height="30" fill="#006C35"/><rect x="9" y="8" width="42" height="2.2" fill="white" rx="1"/><rect x="9" y="12" width="38" height="2.2" fill="white" rx="1"/><rect x="14" y="18.5" width="26" height="2.2" fill="white" rx="1.1"/><polygon points="14,18 14,21 9,19.5" fill="white"/><rect x="39.5" y="17" width="2.2" height="5" fill="white" rx="0.8"/><rect x="37.5" y="18.5" width="6.5" height="1.8" fill="white" rx="0.8"/></svg>,
    qa: <svg style={s} viewBox="0 0 60 30"><rect width="60" height="30" fill="#8D1B3D"/><rect width="15" height="30" fill="white"/><polygon points="15,0 26,5 15,10 26,15 15,20 26,25 15,30" fill="#8D1B3D"/></svg>,
    de: <svg style={s} viewBox="0 0 60 30"><rect width="60" height="10" fill="#000"/><rect y="10" width="60" height="10" fill="#DD0000"/><rect y="20" width="60" height="10" fill="#FFCE00"/></svg>,
    eg: <svg style={s} viewBox="0 0 60 30"><rect width="60" height="10" fill="#CE1126"/><rect y="10" width="60" height="10" fill="white"/><rect y="20" width="60" height="10" fill="black"/><rect x="25" y="10" width="10" height="10" fill="#C09300" opacity="0.7"/></svg>,
    gh: <svg style={s} viewBox="0 0 60 30"><rect width="60" height="10" fill="#CE1126"/><rect y="10" width="60" height="10" fill="#FCD116"/><rect y="20" width="60" height="10" fill="#006B3F"/><polygon points="30,9 32,15 38,15 33,19 35,25 30,21 25,25 27,19 22,15 28,15" fill="black"/></svg>,
  };
  return <span style={w}>{flags[code] ?? <span style={{ background: 'rgba(255,255,255,.15)', padding: '1px 4px', borderRadius: 2, fontSize: 9 }}>{code.toUpperCase()}</span>}<span>{name}</span></span>;
}

// ─── RICH TEXT ────────────────────────────────────────────────────────────────
function Rich({ text, color = 'rgba(255,255,255,.72)', size = 14 }: { text: string; color?: string; size?: number }) {
  return (
    <span style={{ color, fontSize: size, lineHeight: 1.75 }}>
      {text.split(/(\*\*[^*]+\*\*)/).map((p, i) =>
        p.startsWith('**') ? <strong key={i} style={{ color: '#fff', fontWeight: 700 }}>{p.slice(2,-2)}</strong> : <span key={i}>{p}</span>
      )}
    </span>
  );
}

// ─── IMAGE SLOT — server-backed (GCS), shared with main portfolio ─────────────
function ImageSlot({ accent, label, height = 160, width, sk, cover, filledBg }: { accent: string; label: string; height?: number; width?: string; sk: string; cover?: boolean; filledBg?: string }) {
  const lsKey = `mae_has_${sk}`;
  const serverUrl = `/api/portfolio-images/${encodeURIComponent(sk)}`;
  const [hasImage, setHasImage] = useState<boolean | null>(() => {
    try { return localStorage.getItem(lsKey) === '1' ? true : null; } catch { return null; }
  });
  const [uploadTs, setUploadTs] = useState(0);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (hasImage !== null) return;
    fetch(serverUrl, { method: 'HEAD' })
      .then(r => {
        const found = r.ok;
        setHasImage(found);
        try { found ? localStorage.setItem(lsKey, '1') : localStorage.removeItem(lsKey); } catch {}
      })
      .catch(() => setHasImage(false));
  }, [sk, lsKey, serverUrl, hasImage]);

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      try {
        const res = await fetch('/api/portfolio-images', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sk, dataUrl }),
        });
        if (res.ok) {
          setHasImage(true);
          setUploadTs(Date.now());
          try { localStorage.setItem(lsKey, '1'); } catch {}
        }
      } catch {}
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try { await fetch(`/api/portfolio-images/${encodeURIComponent(sk)}`, { method: 'DELETE' }); } catch {}
    setHasImage(false);
    try { localStorage.removeItem(lsKey); } catch {}
  };

  const imgSrc = uploadTs ? `${serverUrl}?t=${uploadTs}` : serverUrl;

  return (
    <div onClick={() => hasImage === false && ref.current?.click()} style={{ borderRadius: 10, border: hasImage ? `1px solid ${accent}33` : `2px dashed ${accent}55`, background: hasImage ? (filledBg ?? 'rgba(0,0,0,.3)') : `${accent}09`, cursor: hasImage === false ? 'pointer' : 'default', overflow: 'hidden', position: 'relative', height, width: width ?? '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <input ref={ref} type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) handleUpload(f); }} style={{ display: 'none' }}/>
      {hasImage === null ? (
        <div style={{ color: 'rgba(255,255,255,.2)', fontSize: 9, letterSpacing: '.06em' }}>loading…</div>
      ) : hasImage ? (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <img src={imgSrc} alt={label} style={{ width: '100%', height: '100%', objectFit: cover ? 'cover' : 'contain', display: 'block' }} onError={() => { setHasImage(false); try { localStorage.removeItem(lsKey); } catch {} }}/>
          <button onClick={handleDelete} style={{ position: 'absolute', top: 6, right: 6, width: 24, height: 24, borderRadius: '50%', background: 'rgba(0,0,0,.7)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity .2s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '0'; }}>×</button>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '10px 12px', pointerEvents: 'none' }}>
          <div style={{ color: accent, fontSize: 24, fontWeight: 300, lineHeight: 1, marginBottom: 5 }}>+</div>
          <div style={{ color: accent, fontSize: 10, fontWeight: 600, marginBottom: 2 }}>{label}</div>
          <div style={{ color: 'rgba(255,255,255,.25)', fontSize: 9 }}>Click to upload</div>
        </div>
      )}
    </div>
  );
}

const tg = (a: string): React.CSSProperties => ({ color: a, fontSize: 10, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 8 });
const h2s: React.CSSProperties = { color: '#fff', fontWeight: 700, lineHeight: 1.18, margin: 0, fontSize: 24 };

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export function StarMapPortfolio() {
  const vpRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ tx: 0, ty: 0, scale: 0.14 });
  const [active, setActive] = useState('hero');
  const [ready, setReady] = useState(false);
  const getVP = useCallback(() => ({ vpW: vpRef.current?.clientWidth ?? window.innerWidth, vpH: vpRef.current?.clientHeight ?? window.innerHeight }), []);
  const nav = useCallback((s: Section) => { const { vpW, vpH } = getVP(); setView({ tx: vpW / 2 - s.nx * s.targetScale, ty: vpH / 2 - s.ny * s.targetScale, scale: s.targetScale }); setActive(s.id); }, [getVP]);
  useEffect(() => {
    const { vpW, vpH } = getVP();
    const sc = Math.min(vpW / UW, vpH / UH) * 0.86;
    setView({ tx: (vpW - UW * sc) / 2, ty: (vpH - UH * sc) / 2, scale: sc });
    setReady(true);
    const t = setTimeout(() => { const h = SECTIONS[0]; const { vpW: vw, vpH: vh } = getVP(); setView({ tx: vw / 2 - h.nx * h.targetScale, ty: vh / 2 - h.ny * h.targetScale, scale: h.targetScale }); }, 900);
    return () => clearTimeout(t);
  }, [getVP]);
  const byId = (id: string) => SECTIONS.find(s => s.id === id)!;

  return (
    <div ref={vpRef} style={{ width: '100%', height: '100vh', overflow: 'hidden', background: '#020817', position: 'relative', fontFamily: "'Inter',-apple-system,sans-serif", userSelect: 'none' }}>
      <div style={{ position: 'absolute', width: UW, height: UH, transformOrigin: '0 0', transform: `translate(${view.tx}px,${view.ty}px) scale(${view.scale})`, transition: ready ? 'transform 0.92s cubic-bezier(0.77,0,0.175,1)' : 'none', willChange: 'transform' }}>
        <img src={IMAGES.universe} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }}/>
        <img src={IMAGES.nebula} alt="" style={{ position: 'absolute', right: 0, top: 0, width: '40%', height: '48%', objectFit: 'cover', opacity: 0.22, mixBlendMode: 'screen' }}/>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: ['radial-gradient(1.5px 1.5px at 400px 250px,rgba(255,255,255,.9) 0%,transparent 100%)','radial-gradient(1px 1px at 1100px 420px,rgba(255,255,255,.7) 0%,transparent 100%)','radial-gradient(2px 2px at 2000px 200px,rgba(200,220,255,.8) 0%,transparent 100%)','radial-gradient(1px 1px at 2800px 550px,rgba(255,255,255,.7) 0%,transparent 100%)','radial-gradient(1.5px 1.5px at 4000px 300px,rgba(255,255,255,.8) 0%,transparent 100%)','radial-gradient(1px 1px at 5200px 450px,rgba(255,255,255,.6) 0%,transparent 100%)','radial-gradient(1px 1px at 1000px 1600px,rgba(255,255,255,.6) 0%,transparent 100%)','radial-gradient(1.5px 1.5px at 3700px 1800px,rgba(255,255,255,.8) 0%,transparent 100%)','radial-gradient(1px 1px at 5800px 2500px,rgba(200,220,255,.7) 0%,transparent 100%)','radial-gradient(1px 1px at 2400px 3400px,rgba(255,255,255,.7) 0%,transparent 100%)','radial-gradient(1px 1px at 6200px 1000px,rgba(255,255,255,.5) 0%,transparent 100%)','radial-gradient(1.5px 1.5px at 350px 4200px,rgba(255,255,255,.5) 0%,transparent 100%)','radial-gradient(1px 1px at 4600px 4000px,rgba(255,255,255,.6) 0%,transparent 100%)'].join(',') }}/>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          <defs><filter id="gl"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          {CONNECTIONS.map(([a, b], i) => { const f = byId(a), t = byId(b); return <g key={i}><line x1={f.nx} y1={f.ny} x2={t.nx} y2={t.ny} stroke="rgba(255,255,255,.09)" strokeWidth="2.5" strokeDasharray="10 7"/><line x1={f.nx} y1={f.ny} x2={t.nx} y2={t.ny} stroke={f.accent} strokeWidth="1" opacity=".28" filter="url(#gl)"/></g>; })}
        </svg>
        {FLOAT_OBJECTS.map((o, i) => <div key={i} style={{ position: 'absolute', left: o.x, top: o.y, width: o.w, height: o.h, transform: `rotate(${o.rot}deg)`, borderRadius: o.round ? '50%' : 14, overflow: 'hidden', border: `2px solid ${o.border}44`, boxShadow: `0 8px 40px rgba(0,0,0,.6),0 0 30px ${o.border}22`, opacity: o.op, pointerEvents: 'none' }}><img src={o.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/></div>)}
        {SECTIONS.map(s => <Panel key={s.id} section={s} isActive={active === s.id} onFocus={() => nav(s)}/>)}
      </div>

      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300, background: 'rgba(2,8,23,.88)', backdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 18px' }}>
        <button onClick={() => nav(SECTIONS[0])} style={{ color: '#fff', fontWeight: 800, fontSize: 16, letterSpacing: '.07em', background: 'none', border: 'none', cursor: 'pointer' }}>MAE</button>
        <div style={{ display: 'flex', gap: 2 }}>
          {SECTIONS.map(s => { const { Icon } = s; const on = active === s.id; return <button key={s.id} onClick={() => nav(s)} title={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '4px 8px', borderRadius: 7, border: 'none', background: on ? `${s.accent}20` : 'transparent', color: on ? s.accent : 'rgba(255,255,255,.35)', cursor: 'pointer', transition: 'all .2s', outline: on ? `1px solid ${s.accent}44` : 'none' }}><Icon size={14}/><span style={{ fontSize: 7, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase' }}>{s.label}</span></button>; })}
        </div>
        <span style={{ fontSize: 9, color: 'rgba(255,255,255,.25)', letterSpacing: '.07em' }}>Digital Marketing Manager</span>
      </nav>

      <div style={{ position: 'fixed', right: 16, top: '50%', transform: 'translateY(-50%)', zIndex: 300, display: 'flex', flexDirection: 'column', gap: 9 }}>
        {SECTIONS.map(s => { const on = active === s.id; return <button key={s.id} onClick={() => nav(s)} title={s.label} style={{ width: on ? 11 : 6, height: on ? 11 : 6, borderRadius: '50%', padding: 0, border: 'none', background: on ? s.accent : 'rgba(255,255,255,.24)', boxShadow: on ? `0 0 10px ${s.accent}` : 'none', cursor: 'pointer', transition: 'all .28s' }}/>; })}
      </div>
      <Minimap view={view} active={active} nav={nav}/>
      <div style={{ position: 'fixed', bottom: 10, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,.18)', fontSize: 8, letterSpacing: '.12em', textTransform: 'uppercase', zIndex: 300, pointerEvents: 'none' }}>Click any node · use nav above to jump</div>
    </div>
  );
}

// ─── PANEL ────────────────────────────────────────────────────────────────────
function Panel({ section, isActive, onFocus }: { section: Section; isActive: boolean; onFocus: () => void }) {
  const { nx, ny, pw, ph, accent, bg } = section;
  return (
    <div onClick={onFocus} style={{ position: 'absolute', left: nx - pw / 2, top: ny - ph / 2, width: pw, height: ph, background: bg, border: `2px solid ${isActive ? accent : 'rgba(255,255,255,.09)'}`, borderRadius: 20, backdropFilter: 'blur(22px)', boxShadow: isActive ? `0 0 70px ${accent}44,0 0 140px ${accent}18,inset 0 1px 0 rgba(255,255,255,.08)` : '0 14px 60px rgba(0,0,0,.68),inset 0 1px 0 rgba(255,255,255,.04)', transition: 'box-shadow .4s,border-color .4s', cursor: 'pointer', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 3, flexShrink: 0, background: `linear-gradient(90deg,${accent},transparent)` }}/>
      {/* paddingTop clears the fixed nav bar */}
      <div style={{ flex: 1, padding: '18px 24px', paddingTop: 52, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 0 }}>
        <SlideContent section={section}/>
      </div>
    </div>
  );
}

// ─── SLIDES ───────────────────────────────────────────────────────────────────
function SlideContent({ section }: { section: Section }) {
  const { id, accent } = section;

  if (id === 'hero') return (
    <div style={{ display: 'flex', height: '100%', gap: 30 }}>
      <div style={{ flex: '0 0 53%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 13 }}>
        <div style={tg(accent)}>{CONTENT.title}</div>
        <h1 style={{ color: '#fff', fontWeight: 800, lineHeight: 1.06, margin: 0, fontSize: 58 }}>
          {CONTENT.name.split('\n').map((l, i) => <span key={i} style={{ display: 'block' }}>{l}</span>)}
        </h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {CONTENT.tagline.split(' · ').map(t => <span key={t} style={{ background: `${accent}20`, border: `1px solid ${accent}44`, color: accent, fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 20 }}>{t}</span>)}
        </div>
        <p style={{ color: '#fff', fontSize: 16, fontWeight: 600, lineHeight: 1.5, margin: 0 }}>{CONTENT.headline}</p>
        <p style={{ color: 'rgba(255,255,255,.48)', fontSize: 13, lineHeight: 1.5, margin: 0 }}>{CONTENT.subTagline}</p>
        <a href={CONTENT.linkedin} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', color: '#fff', background: accent, padding: '10px 20px', borderRadius: 10, fontSize: 14, fontWeight: 700, textDecoration: 'none', width: 'fit-content', marginTop: 4 }}>Connect on LinkedIn</a>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'stretch' }}>
        <ImageSlot accent={accent} label="Upload headshot here" height={560} sk="hero_headshot" cover/>
      </div>
    </div>
  );

  if (id === 'about') return (
    <div style={{ display: 'flex', gap: 26, height: '100%' }}>
      <div style={{ flex: '0 0 36%', borderRadius: 14, overflow: 'hidden', border: `1.5px solid ${accent}33`, position: 'relative', minHeight: 260, alignSelf: 'stretch' }}>
        <img src={IMAGES.somerset} alt="Glastonbury Tor" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }}/>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 12px', background: 'linear-gradient(transparent,rgba(4,47,30,.96))' }}>
          <p style={{ color: 'rgba(255,255,255,.48)', fontSize: 10, margin: 0, fontStyle: 'italic' }}>Glastonbury Tor, Somerset</p>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
        <div style={tg(accent)}>About Me</div>
        <h2 style={{ ...h2s, fontSize: 22 }}>Somerset-based. Globally focused.</h2>
        <p style={{ margin: 0 }}><Rich text={CONTENT.bio}/></p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CONTENT.education.map((e, i) => (
            <div key={i} style={{ padding: '10px 12px', background: `${accent}10`, borderRadius: 10, border: `1px solid ${accent}33` }}>
          <div style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{e.degree}</div>
          <div style={{ color: accent, fontSize: 11, marginTop: 2 }}>{e.school}</div>
          <div style={{ color: 'rgba(255,255,255,.42)', fontSize: 11, marginTop: 3, lineHeight: 1.7 }}>{e.note}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: '9px 12px', background: 'rgba(255,255,255,.05)', borderRadius: 10, border: '1px solid rgba(255,255,255,.08)' }}>
          <div style={{ color: 'rgba(255,255,255,.35)', fontSize: 9, marginBottom: 3, textTransform: 'uppercase', letterSpacing: '.1em' }}>Markets</div>
          <div style={{ color: '#fff', fontSize: 11, lineHeight: 1.7 }}>{CONTENT.markets}</div>
        </div>
      </div>
    </div>
  );

  // RESULTS — stats left, certs right
  if (id === 'results') return (
    <div style={{ display: 'flex', gap: 20, height: '100%' }}>
      {/* Left — stats */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div>
          <div style={tg(accent)}>Key Results</div>
          <h2 style={{ ...h2s, fontSize: 22, marginBottom: 10 }}>Measurable impact, every campaign.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flex: 1 }}>
          {CONTENT.stats.map(({ value, label, org, flags, subtitle }) => (
            <div key={label} style={{ background: 'rgba(255,255,255,.05)', borderRadius: 11, padding: '14px 14px', border: `1px solid ${accent}33`, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ color: accent, fontSize: 36, fontWeight: 900, lineHeight: 1 }}>{value}</div>
              <div style={{ color: '#fff', fontSize: 17, fontWeight: 600, lineHeight: 1.3 }}>{label}</div>
              {subtitle && <div style={{ color: 'rgba(255,255,255,.55)', fontSize: 13, lineHeight: 1.4 }}>{subtitle}</div>}
              <div style={{ color: 'rgba(255,255,255,.42)', fontSize: 13 }}>{org}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 2 }}>
                {flags.map(f => <FlagSVG key={f.code} code={f.code} name={f.name}/>)}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Right — certifications vertical: logo top, text bottom, centred */}
      <div style={{ flex: '0 0 235px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={tg(accent)}>Certifications & Qualifications</div>
        {CONTENT.certs.map(c => (
          <div key={c.sk} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px 10px', background: 'rgba(255,255,255,.04)', borderRadius: 10, border: `1px solid ${accent}33`, flex: 1, textAlign: 'center' }}>
            <ImageSlot accent={accent} label="Logo" height={66} width="104px" sk={c.sk} filledBg={c.filledBg}/>
            <div>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 700, lineHeight: 1.3 }}>{c.label}</div>
              <div style={{ color: 'rgba(255,255,255,.42)', fontSize: 11, marginTop: 3 }}>{c.org}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ASRS — UK WORK
  if (id === 'asrs') return (
    <div style={{ display: 'flex', gap: 22, height: '100%' }}>
      {/* Left — text */}
      <div style={{ flex: '0 0 44%', display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div>
          <div style={tg(accent)}>Case Study · UK</div>
          <h2 style={{ ...h2s, fontSize: 20, marginBottom: 8 }}>Zero to 4,400% ROMI — in one year.</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <ImageSlot accent={accent} label="ASRS logo" height={42} width="64px" sk="asrs_logo"/>
            <div>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{CONTENT.asrs.company}</div>
              <div style={{ color: accent, fontSize: 11, fontWeight: 600 }}>{CONTENT.asrs.role}</div>
              <div style={{ color: 'rgba(255,255,255,.38)', fontSize: 10 }}>{CONTENT.asrs.period}</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
          {CONTENT.asrs.bullets.map((b, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <span style={{ color: accent, fontWeight: 700, flexShrink: 0, fontSize: 13 }}>—</span>
              <p style={{ margin: 0 }}><Rich text={b} size={12}/></p>
            </div>
          ))}
          {/* SEO #1 — 100% taller than before, same width */}
          <ImageSlot accent={accent} label="SEO screenshot 1" height={210} sk="asrs_seo1"/>
        </div>
        <div style={{ borderLeft: `3px solid ${accent}`, paddingLeft: 12, marginTop: 4 }}>
          <p style={{ color: 'rgba(255,255,255,.85)', fontSize: 16, fontStyle: 'italic', lineHeight: 1.7, margin: '0 0 6px' }}>"{CONTENT.asrs.quote.text}"</p>
          <p style={{ color: accent, fontSize: 11, fontWeight: 600, margin: 0 }}>{CONTENT.asrs.quote.attribution}</p>
        </div>
      </div>
      {/* Right — Google Ads → Map (full width) → SEO ×2 side by side */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 9 }}>
        <ImageSlot accent={accent} label="Google Ads dashboard" height={110} sk="asrs_gads"/>
        <ImageSlot accent={accent} label="UK geo map" height={356} sk="asrs_map"/>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
          <ImageSlot accent={accent} label="SEO screenshot 2" height={195} sk="asrs_seo2"/>
          <ImageSlot accent={accent} label="SEO screenshot 3" height={195} sk="asrs_seo3"/>
        </div>
      </div>
    </div>
  );

  // GLOBAL — blu + LLG
  if (id === 'global') return (
    <div style={{ display: 'flex', gap: 22, height: '100%' }}>
      {/* Left — campaign text cards + LLG landscape banner at the bottom */}
      <div style={{ flex: '0 0 40%', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <div style={tg(accent)}>Global Campaigns</div>
          <h2 style={{ ...h2s, fontSize: 20, marginBottom: 4 }}>Campaigns that moved markets.</h2>
        </div>
        {CONTENT.global.map((c, idx) => (
          <div key={c.name} style={{ background: 'rgba(255,255,255,.04)', borderRadius: 11, padding: '14px 14px', border: `1px solid ${accent}33`, ...(idx === 0 ? { flex: 1 } : { flexShrink: 0 }) }}>
            <div style={{ color: '#fff', fontSize: 16, fontWeight: 800, marginBottom: 5 }}>
              {c.url ? <a href={c.url} target="_blank" rel="noreferrer" style={{ color: '#fff', textDecoration: 'none' }}>{c.name} ↗</a> : c.name}
            </div>
            <div style={{ color: accent, fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{c.stats}</div>
            <div style={{ color: 'rgba(255,255,255,.38)', fontSize: 11, marginBottom: 8 }}>{c.meta}</div>
            <p style={{ margin: 0, color: 'rgba(255,255,255,.68)', fontSize: 13, lineHeight: 1.65 }}>{c.role}</p>
          </div>
        ))}
        {/* LLG landscape banner — moved under the LLG text card, enlarged */}
        <ImageSlot accent={accent} label="Netflix / wide visual (landscape)" height={155} sk="llg_v2"/>
      </div>
      {/* Right — blu visuals + ads, then LLG portrait centred and enlarged */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <div style={{ color: accent, fontSize: 9, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 8 }}>blu / Swissblu</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            <ImageSlot accent={accent} label="Campaign visual 1" height={180} sk="blu_v1"/>
            <ImageSlot accent={accent} label="Campaign visual 2" height={180} sk="blu_v2"/>
            <ImageSlot accent={accent} label="Campaign visual 3" height={180} sk="blu_v3"/>
          </div>
          <div style={{ marginTop: 8 }}>
            <ImageSlot accent={accent} label="Ads manager screenshot" height={150} width="70%" sk="blu_ads1"/>
          </div>
        </div>
        {/* LLG portrait poster — centred in remaining space, enlarged */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ImageSlot accent={accent} label="Movie poster (portrait)" height={260} width="44%" sk="llg_v1" cover/>
        </div>
      </div>
    </div>
  );

  // REAL ESTATE — new slide 6, 9 slots
  if (id === 'realestate') return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div>
        <div style={tg(accent)}>Case Study · Real Estate</div>
        <h2 style={{ ...h2s, fontSize: 20, marginBottom: 4 }}>{CONTENT.realestate.heading}</h2>
        <div style={{ color: accent, fontSize: 12, fontWeight: 600, marginBottom: 3 }}>{CONTENT.realestate.projects}</div>
        <div style={{ color: 'rgba(255,255,255,.35)', fontSize: 11, marginBottom: 6 }}>{CONTENT.realestate.meta}</div>
        <p style={{ margin: 0, color: 'rgba(255,255,255,.62)', fontSize: 12, lineHeight: 1.6 }}>{CONTENT.realestate.role}</p>
      </div>

      {/* Row 1 — 7 portrait image slots, sized for 334×471 images (ratio ≈ 0.71) */}
      <div style={{ display: 'flex', gap: 8 }}>
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ flex: 1 }}>
            <ImageSlot accent={accent} label={`Visual ${i + 1}`} height={195} sk={`re_v${i + 1}`}/>
          </div>
        ))}
      </div>

      {/* Row 2 — 2 wider ad manager screenshots (landscape) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
        <ImageSlot accent={accent} label="Meta Ads manager screenshot (landscape)" height={175} sk="re_ads1"/>
        <ImageSlot accent={accent} label="Google Ads manager screenshot (landscape)" height={175} sk="re_ads2"/>
      </div>

      {/* Row 3 — 3 video embeds — Facebook posts (portrait ~3:4, fixed narrow width) */}
      <div style={{ display: 'flex', gap: 9 }}>
        {VIDEO_EMBEDS_RE.map(({ src, label }) => (
          <div key={src} style={{ width: 210, flexShrink: 0, borderRadius: 10, overflow: 'hidden', border: `1.5px solid ${accent}44`, display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: 'rgba(255,255,255,.06)', padding: '3px 9px', fontSize: 9, color: 'rgba(255,255,255,.4)', fontWeight: 600, flexShrink: 0 }}>{label}</div>
            <iframe width="100%" style={{ aspectRatio: '3/4', display: 'block', border: 'none' }} src={src} allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen title={label} scrolling="no" frameBorder="0"/>
          </div>
        ))}
      </div>
    </div>
  );

  // UN / NGO / FREELANCE
  if (id === 'un') return (
    <div style={{ display: 'flex', gap: 22, height: '100%' }}>

      {/* Left — 3 text sections */}
      <div style={{ flex: '0 0 47%', display: 'flex', flexDirection: 'column', gap: 13, overflowY: 'auto' }}>
        <div style={tg(accent)}>UN / NGO / Freelance</div>

        {/* ── UNDRR ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ background: '#fff', borderRadius: 7, padding: '4px 7px', flexShrink: 0 }}>
              <img src={IMAGES.unLogo} alt="UN UNDRR" style={{ height: 34, display: 'block', objectFit: 'contain' }} onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}/>
            </div>
            <div>
            <div style={{ color: '#fff', fontSize: 12, fontWeight: 700, lineHeight: 1.35 }}>United Nations Office for Disaster Risk Reduction - Arab States</div>
              <div style={{ color: 'rgba(255,255,255,.4)', fontSize: 11, marginTop: 2 }}>June – September 2020</div>
            </div>
          </div>
          <p style={{ margin: 0, color: 'rgba(255,255,255,.65)', fontSize: 11.5, lineHeight: 1.68 }}>
            Led digital campaign delivery for UNDRR's regional communications team during the height of the COVID-19 pandemic in 2020 - a period of critical public awareness need. Planned and executed paid media campaigns targeting policy and public audiences across the Arab States region, with goals of increasing awareness and driving traffic to the official UNDRR website. Managed social media content and strengthened online visibility across key platforms.
          </p>
        </div>

        {/* ── Freelance ── */}
        <div style={{ padding: '11px 13px', background: `${accent}0e`, borderRadius: 10, border: `1px solid ${accent}30`, display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div style={{ color: accent, fontSize: 11, fontWeight: 700 }}>Freelance Digital Marketing · June 2020 – June 2023</div>
          <p style={{ margin: 0, color: 'rgba(255,255,255,.65)', fontSize: 11.5, lineHeight: 1.68 }}>
            Worked with clients across the UK, EMEA, and GCC spanning non-profit, e-commerce, real estate, petroleum, food and beverage, retail, tourism, medical, beauty, cinema, and mobile apps - including a UN body and major regional brands.
          </p>
          <p style={{ margin: 0, color: 'rgba(255,255,255,.45)', fontSize: 11, lineHeight: 1.6, fontStyle: 'italic' }}>
            Selected UK project: Created editorial content, pricing collateral, and offline marketing materials for Vicky's Beauty Box (UK).
          </p>
          {/* Freelance inline image blocks */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
            <ImageSlot accent={accent} label="Freelance campaign visual" height={90} sk="un_fl_1"/>
            <ImageSlot accent={accent} label="Freelance campaign visual" height={90} sk="un_fl_2"/>
          </div>
        </div>

        {/* ── VAAL Real Estate ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div style={{ color: accent, fontSize: 11, fontWeight: 700 }}>VAAL Real Estate · Digital Marketing Manager · Oct 2021 – June 2023</div>
          <p style={{ margin: 0, color: 'rgba(255,255,255,.65)', fontSize: 11.5, lineHeight: 1.68 }}>
            Led remote digital marketing team. Developed lead generation campaigns that increased closed deals by 23% within 6 months.
          </p>
        </div>
      </div>

      {/* Right — UNDRR images → Freelance visuals → VAAL image + horizontal video */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>

        {/* UNDRR visuals */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <ImageSlot accent={accent} label="UNDRR campaign screenshot or social post" height={155} sk="un_1"/>
          <ImageSlot accent={accent} label="UNDRR analytics or reach screenshot" height={155} sk="un_2"/>
        </div>

        {/* Freelance visuals — 4 blocks */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8 }}>
          <ImageSlot accent={accent} label="Freelance visual" height={115} sk="un_3"/>
          <ImageSlot accent={accent} label="Freelance visual" height={115} sk="un_4"/>
          <ImageSlot accent={accent} label="Freelance visual" height={115} sk="un_fl_3"/>
          <ImageSlot accent={accent} label="Freelance visual" height={115} sk="un_fl_4"/>
        </div>

        {/* VAAL — image left + horizontal 16:9 video right */}
        <div style={{ display: 'flex', gap: 10, flex: 1 }}>
          <div style={{ flex: '0 0 38%' }}>
            <ImageSlot accent={accent} label="VAAL visual image" height={145} sk="un_5"/>
          </div>
          <div style={{ flex: 1, borderRadius: 10, overflow: 'hidden', border: `1px solid ${accent}33`, background: 'rgba(0,0,0,.28)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: `${accent}12`, color: accent, fontSize: 9, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', padding: '4px 10px', flexShrink: 0 }}>VAAL Real Estate · Campaign Video</div>
            <iframe width="100%" style={{ aspectRatio: '16/9', display: 'block', border: 'none', flex: 1 }} src="https://www.youtube.com/embed/MYHsO-wVEzk" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen title="VAAL video"/>
          </div>
        </div>

      </div>
    </div>
  );

  // REVIEWS
  if (id === 'video') return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div>
        <div style={tg(accent)}>Testimonials</div>
        <h2 style={h2s}>Reviews</h2>
        <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 12, margin: '3px 0 0' }}>What people say about me.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flex: 1 }}>
        {CONTENT.reviews.map((r, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,.04)', borderRadius: 14, padding: '18px 18px', border: `1px solid ${accent}33`, display: 'flex', flexDirection: 'column', gap: 12, position: 'relative', overflow: 'hidden' }}>
            {/* Opening quote mark */}
            <div style={{ position: 'absolute', top: 10, right: 16, fontSize: 64, lineHeight: 1, color: `${accent}18`, fontFamily: 'Georgia, serif', fontWeight: 900, pointerEvents: 'none', userSelect: 'none' }}>"</div>
            <p style={{ color: 'rgba(255,255,255,.82)', fontSize: 13, lineHeight: 1.72, margin: 0, fontStyle: 'italic', flex: 1 }}>"{r.text}"</p>
            <div style={{ borderTop: `1px solid ${accent}28`, paddingTop: 10, marginTop: 'auto' }}>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{r.name}</div>
              <div style={{ color: accent, fontSize: 11, marginTop: 2 }}>{r.title}</div>
              {r.company && <div style={{ color: 'rgba(255,255,255,.38)', fontSize: 10, marginTop: 2 }}>{r.company}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // CLIENTS — interactive world map
  if (id === 'clients') return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      {/* Header */}
      <div>
        <div style={tg(accent)}>Clients & Partners</div>
        <h2 style={{ ...h2s, marginBottom: 4 }}>Trusted across 14 international markets.</h2>
        <p style={{ margin: 0, color: 'rgba(255,255,255,.4)', fontSize: 11 }}>Hover over a highlighted country to see clients and projects.</p>
      </div>

      {/* World map — fills remaining space */}
      <div style={{ flex: 1, position: 'relative', borderRadius: 12, overflow: 'hidden', border: `1px solid ${accent}22`, background: 'rgba(0,0,0,.18)', minHeight: 340 }}>
        <WorldMap accent={accent}/>
      </div>

      {/* Client logo upload slots */}
      <div>
        <div style={{ color: accent, fontSize: 9, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 8 }}>Client Logos</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 8 }}>
          {Array.from({ length: 8 }, (_, i) => (
            <ImageSlot key={i} accent={accent} label={`Logo ${i + 1}`} height={54} sk={`client_logo_map_${i}`}/>
          ))}
        </div>
      </div>
    </div>
  );

  // CONTACT
  if (id === 'contact') return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12, height: '100%' }}>
      <div style={tg(accent)}>Get in Touch</div>
      <h2 style={{ ...h2s, fontSize: 28, marginBottom: 0 }}>Let's work together.</h2>

      {/* Availability */}
      <p style={{ color: accent, fontSize: 13, fontWeight: 600, margin: 0 }}>
        Available for interviews now. Open to permanent, contract, and senior freelance roles.
      </p>

      {/* Positioning */}
      <p style={{ color: 'rgba(255,255,255,.65)', fontSize: 13, lineHeight: 1.7, margin: 0 }}>
        Specialising in performance marketing, paid media, SEO, CRM, and multi-channel strategy — across B2B, B2C, DTC and e-commerce sectors.
      </p>

      {/* Primary buttons */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 2 }}>
        <a href={CONTENT.linkedin} target="_blank" rel="noreferrer"
          style={{ color: '#fff', background: '#0a66c2', padding: '11px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>
          LinkedIn — Moustafa Al-Etreby
        </a>
        <a href="https://drive.google.com/file/d/186BvDmVRY950Z4sGY-makog5GYlLqQI2/view?usp=sharing" target="_blank" rel="noreferrer"
          style={{ color: '#fff', background: `${accent}20`, border: `1.5px solid ${accent}55`, padding: '11px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600, textDecoration: 'none', display: 'inline-block' }}>
          Download CV (PDF)
        </a>
      </div>

      {/* Contact details */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <a href={`mailto:${CONTENT.email}`}
          style={{ color: '#fff', background: `${accent}15`, border: `1px solid ${accent}40`, padding: '9px 14px', borderRadius: 9, fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>
          {CONTENT.email}
        </a>
        <div style={{ color: '#fff', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', padding: '9px 14px', borderRadius: 9, fontSize: 12 }}>
          {CONTENT.phone}
        </div>
        <div style={{ color: 'rgba(255,255,255,.7)', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', padding: '9px 14px', borderRadius: 9, fontSize: 12 }}>
          {CONTENT.location}
        </div>
      </div>

      {/* Legal note */}
      <p style={{ color: 'rgba(255,255,255,.32)', fontSize: 10, margin: 0, borderTop: '1px solid rgba(255,255,255,.07)', paddingTop: 10 }}>
        Full UK work authorisation. No visa sponsorship required.
      </p>
    </div>
  );

  return null;
}

// ─── WORLD MAP COMPONENT ──────────────────────────────────────────────────────
// Renders absolutely into a `position: relative` parent — parent must have an explicit height.
function WorldMap({ accent }: { accent: string }) {
  const [tooltip, setTooltip] = useState<{ name: string; clients: string[]; x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* Strategic grid overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none', zIndex: 1 }}/>
      {/* @ts-ignore */}
      <ComposableMap projection="geoNaturalEarth1" style={{ width: '100%', height: '100%' }}>
        {/* @ts-ignore */}
        <Geographies geography={GEO_URL}>
          {({ geographies }: { geographies: any[] }) =>
            geographies.map((geo: any) => {
              const data = WORLD_MARKET_DATA[String(geo.id)];
              return (
                // @ts-ignore
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={data ? `${accent}cc` : 'rgba(255,255,255,0.06)'}
                  stroke={data ? `${accent}55` : 'rgba(255,255,255,0.15)'}
                  strokeWidth={0.5}
                  style={{
                    default: { outline: 'none' },
                    hover: { outline: 'none', fill: data ? '#fff' : 'rgba(255,255,255,0.14)', cursor: data ? 'pointer' : 'default' },
                    pressed: { outline: 'none' },
                  }}
                  onMouseEnter={(evt: any) => {
                    if (!data) return;
                    const rect = containerRef.current?.getBoundingClientRect() ?? { left: 0, top: 0 };
                    setTooltip({ name: data.name, clients: data.clients, x: evt.clientX - rect.left, y: evt.clientY - rect.top });
                  }}
                  onMouseLeave={() => setTooltip(null)}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {/* Strategic map tooltip — line from hover point to intel box */}
      {tooltip && (() => {
        const cw = containerRef.current?.offsetWidth ?? 600;
        const ch = containerRef.current?.offsetHeight ?? 400;
        const boxW = 220;
        const boxH = Math.min(28 + tooltip.clients.length * 16 + 16, ch - 20);
        // Pin box to right side or left side depending on hover position
        const pinRight = tooltip.x < cw * 0.6;
        const boxX = pinRight ? Math.min(cw - boxW - 10, tooltip.x + 60) : Math.max(10, tooltip.x - boxW - 60);
        const boxY = Math.max(8, Math.min(tooltip.y - boxH / 2, ch - boxH - 8));
        const lineX2 = pinRight ? boxX : boxX + boxW;
        const lineY2 = boxY + boxH / 2;
        return (
          <>
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
              <line x1={tooltip.x} y1={tooltip.y} x2={lineX2} y2={lineY2} stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.7"/>
              <circle cx={tooltip.x} cy={tooltip.y} r="4" fill={accent} opacity="0.9"/>
            </svg>
            <div style={{
              position: 'absolute',
              left: boxX,
              top: boxY,
              width: boxW,
              background: 'rgba(2,8,23,.97)',
              border: `1.5px solid ${accent}`,
              borderRadius: 8,
              padding: '9px 13px',
              zIndex: 11,
              pointerEvents: 'none',
              boxShadow: `0 0 20px ${accent}33, 0 6px 28px rgba(0,0,0,.8)`,
              backdropFilter: 'blur(12px)',
            }}>
              {/* Header bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, paddingBottom: 6, borderBottom: `1px solid ${accent}33` }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}`, flexShrink: 0 }}/>
                <div style={{ color: accent, fontSize: 11, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase' }}>{tooltip.name}</div>
              </div>
              {tooltip.clients.map((c: string, i: number) => (
                <div key={i} style={{ color: 'rgba(255,255,255,.78)', fontSize: 10, lineHeight: 1.6, paddingLeft: 8, position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: accent, fontWeight: 700 }}>›</span>
                  {c}
                </div>
              ))}
            </div>
          </>
        );
      })()}
    </div>
  );
}

// ─── SOCIAL AREA ──────────────────────────────────────────────────────────────
function SocialArea({ accent }: { accent: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderRadius: 10, border: `1.5px dashed ${accent}44`, background: `${accent}07`, padding: '10px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }} onClick={() => setOpen(!open)}>
        <div>
          <div style={{ color: accent, fontSize: 9, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>Social Media Posts</div>
          <div style={{ color: 'rgba(255,255,255,.32)', fontSize: 10, marginTop: 2 }}>Instagram · TikTok · LinkedIn · YouTube — edit SOCIAL_EMBEDS at top of file</div>
        </div>
        <span style={{ color: accent, fontSize: 18, fontWeight: 300, marginLeft: 12 }}>{open ? '−' : '+'}</span>
      </div>
      {open && (
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
          {SOCIAL_EMBEDS.map(({ type, url, label }) => (
            <div key={url} style={{ background: 'rgba(255,255,255,.05)', borderRadius: 9, padding: '9px 11px', border: '1px solid rgba(255,255,255,.08)' }}>
              <div style={{ color: accent, fontSize: 8, fontWeight: 700, marginBottom: 4, textTransform: 'uppercase' }}>{type}</div>
              <div style={{ color: 'rgba(255,255,255,.42)', fontSize: 10, marginBottom: 6 }}>{label}</div>
              {type === 'youtube'
                ? <iframe width="100%" style={{ aspectRatio: '16/9', border: 'none', borderRadius: 7 }} src={url} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen title={label}/>
                : <a href={url} target="_blank" rel="noreferrer" style={{ color: accent, fontSize: 11, fontWeight: 600, textDecoration: 'none', padding: '6px 10px', background: `${accent}18`, borderRadius: 7, display: 'inline-block' }}>View post →</a>
              }
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── MINIMAP ──────────────────────────────────────────────────────────────────
function Minimap({ view, active, nav }: { view: { tx: number; ty: number; scale: number }; active: string; nav: (s: Section) => void }) {
  const MW = 192, MH = 130, scX = MW / UW, scY = MH / UH;
  return (
    <div style={{ position: 'fixed', bottom: 36, left: 16, zIndex: 300, width: MW, height: MH, background: 'rgba(2,8,23,.9)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 10, overflow: 'hidden', backdropFilter: 'blur(8px)' }}>
      <img src={IMAGES.universe} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .32 }}/>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {CONNECTIONS.map(([a, b], i) => { const f = SECTIONS.find(s => s.id === a)!, t = SECTIONS.find(s => s.id === b)!; return <line key={i} x1={f.nx * scX} y1={f.ny * scY} x2={t.nx * scX} y2={t.ny * scY} stroke="rgba(255,255,255,.16)" strokeWidth=".9"/>; })}
      </svg>
      {SECTIONS.map(s => <button key={s.id} onClick={() => nav(s)} title={s.label} style={{ position: 'absolute', left: s.nx * scX - (active === s.id ? 5 : 3), top: s.ny * scY - (active === s.id ? 5 : 3), width: active === s.id ? 10 : 6, height: active === s.id ? 10 : 6, borderRadius: '50%', background: s.accent, boxShadow: `0 0 6px ${s.accent}`, border: 'none', cursor: 'pointer', padding: 0, transition: 'all .3s' }}/>)}
      <div style={{ position: 'absolute', bottom: 3, left: 6, color: 'rgba(255,255,255,.2)', fontSize: 7, letterSpacing: '.06em' }}>CONSTELLATION MAP</div>
    </div>
  );
}
