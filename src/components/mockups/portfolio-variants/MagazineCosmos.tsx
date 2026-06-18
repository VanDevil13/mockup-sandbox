import React, { useEffect } from "react";

export function MagazineCosmos() {
  // Navigation smooth scroll
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#050B14] text-slate-200 font-sans selection:bg-cyan-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-[#050B14]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-['Playfair_Display'] text-xl tracking-widest text-white font-bold uppercase">MA.</div>
          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium text-slate-300">
            <button onClick={() => scrollTo('about')} className="hover:text-cyan-400 transition-colors">About</button>
            <button onClick={() => scrollTo('results')} className="hover:text-cyan-400 transition-colors">Results</button>
            <button onClick={() => scrollTo('work')} className="hover:text-cyan-400 transition-colors">Work</button>
            <button onClick={() => scrollTo('reel')} className="hover:text-cyan-400 transition-colors">Reel</button>
            <button onClick={() => scrollTo('skills')} className="hover:text-cyan-400 transition-colors">Skills</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/__mockup/images/hero-milkyway.png" alt="Milky Way" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050B14]/50 to-[#050B14]"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-cyan-400 tracking-[0.2em] uppercase text-sm md:text-base mb-6 font-semibold">14+ Years Experience</h2>
          <h1 className="font-['Playfair_Display'] text-6xl md:text-8xl lg:text-9xl text-white leading-none mb-8 tracking-tight drop-shadow-2xl">
            Moustafa <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Al Etreby</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light tracking-wide max-w-2xl mx-auto drop-shadow-md">
            Marketing Professional
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-white mb-10">The Strategist</h2>
            <p className="text-2xl md:text-3xl text-slate-300 leading-relaxed font-light italic border-l-2 border-cyan-400 pl-8">
              "I'm a marketing professional with over a decade of experience crafting strategies aligned with business objectives. My expertise spans social media advertising, Google Ads, and developing marketing plans that maximise the potential of each channel."
            </p>
          </div>
          <div className="relative aspect-[3/4] md:aspect-square">
            <img src="/__mockup/images/nebula-detail.png" alt="Nebula" className="w-full h-full object-cover rounded-sm shadow-[0_0_50px_rgba(34,211,238,0.15)]" />
            <div className="absolute inset-0 border border-white/10 rounded-sm m-4"></div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="py-32 px-6 relative bg-[#0a0f1d] overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/__mockup/images/hero-milkyway.png" alt="Cosmos" className="w-full h-full object-cover opacity-30 mix-blend-screen" />
          <div className="absolute inset-0 bg-[#0a0f1d]/80"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <div className="font-['Playfair_Display'] text-6xl md:text-7xl text-cyan-400 mb-4 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">+4,409%</div>
              <div className="text-slate-400 uppercase tracking-widest text-sm font-semibold">ROMI (ASRS Ltd)</div>
            </div>
            <div>
              <div className="font-['Playfair_Display'] text-6xl md:text-7xl text-purple-400 mb-4 drop-shadow-[0_0_15px_rgba(192,132,252,0.5)]">200%</div>
              <div className="text-slate-400 uppercase tracking-widest text-sm font-semibold">Sales Increase (blu)</div>
            </div>
            <div>
              <div className="font-['Playfair_Display'] text-6xl md:text-7xl text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">1st</div>
              <div className="text-slate-400 uppercase tracking-widest text-sm font-semibold">Egyptian Doc on Netflix</div>
            </div>
            <div>
              <div className="font-['Playfair_Display'] text-6xl md:text-7xl text-cyan-400 mb-4 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">85%</div>
              <div className="text-slate-400 uppercase tracking-widest text-sm font-semibold">Real Estate Sold Digitally</div>
            </div>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-['Playfair_Display'] text-5xl md:text-7xl text-white mb-20 text-center">Selected Work</h2>
          
          <div className="space-y-32">
            {[
              {
                company: "ASRS Ltd (UK)",
                role: "Marketing Manager",
                year: "2023–Present",
                detail: "+4,409.7% ROMI; built digital ecosystem & CRM from scratch; Google Ads, LinkedIn, SEO #1 rankings"
              },
              {
                company: "United Nations UNDRR",
                role: "Arab States Digital Marketing Manager",
                year: "June–Sept 2020",
                detail: "Managed digital presence across the Arab region."
              },
              {
                company: "Lift Like a Girl",
                role: "Digital Campaign Manager",
                year: "Netflix Documentary",
                detail: "First Egyptian documentary on Netflix."
              },
              {
                company: "Jobadge.com",
                role: "Digital Marketing Team Leader",
                year: "July 2019–May 2020",
                detail: "Lead marketing team and digital operations."
              },
              {
                company: "blu (swissblu.com)",
                role: "Marketing Strategy",
                year: "UAE/SA/Qatar/UK/Germany",
                detail: "200% sales increase, CPA reduced from $40 to $7."
              },
              {
                company: "Real Estate",
                role: "Digital Marketing",
                year: "Dubai & Egypt",
                detail: "EMAAR, DAMAC, Palm Hills, Hyde Park. 85% units sold digitally."
              },
              {
                company: "Macknmall",
                role: "Digital Roadmap",
                year: "eCommerce",
                detail: "Digital roadmap resolved cash flow crisis."
              }
            ].map((job, i) => (
              <div key={i} className={`flex flex-col md:flex-row gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1 w-full bg-[#0d1424] aspect-video flex items-center justify-center p-12 border border-white/5 relative group overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                   <div className="relative z-10 text-center">
                     <div className="text-4xl md:text-5xl font-['Playfair_Display'] text-white mb-4 group-hover:scale-105 transition-transform duration-700">{job.company}</div>
                   </div>
                </div>
                <div className="flex-1 w-full space-y-6">
                  <div className="text-cyan-400 font-mono text-sm tracking-widest">{job.year}</div>
                  <h3 className="text-3xl font-['Playfair_Display'] text-white">{job.role}</h3>
                  <p className="text-slate-400 text-lg leading-relaxed">{job.detail}</p>
                  <button className="inline-block mt-4 text-white uppercase tracking-widest text-sm border-b border-cyan-400 pb-1 hover:text-cyan-400 transition-colors">View Campaign</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reel */}
      <section id="reel" className="py-32 px-6 bg-[#0a0f1d] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-5xl md:text-7xl text-white mb-6">Campaign Highlights</h2>
            <p className="text-slate-400 font-mono text-sm">Note: Replace embed URLs with your actual campaign video links</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-video rounded-xl overflow-hidden shadow-[0_0_30px_rgba(192,132,252,0.15)] ring-1 ring-white/10">
              <iframe 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                title="Campaign Video 1"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.15)] ring-1 ring-white/10">
              <iframe 
                src="https://www.youtube.com/embed/jNQXAC9IVRw" 
                title="Campaign Video 2"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-white mb-16">Capabilities</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["Social Media Ads", "Google Ads", "SEO", "LinkedIn B2B", "CRM & Digital Ecosystems", "Lead Generation", "B2B & B2C Strategy"].map(skill => (
              <span key={skill} className="px-6 py-3 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 bg-[#02050a] text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-['Playfair_Display'] text-2xl font-bold text-white tracking-widest uppercase">MA.</div>
          <p className="text-slate-400 text-sm max-w-xl">
            Markets: Arabian Gulf, North Africa, Malaysia, Turkey, China, USA, UK
          </p>
          <a href="https://www.linkedin.com/in/moustafaaletreby/" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-white transition-colors uppercase tracking-widest text-sm font-semibold">
            LinkedIn Profile
          </a>
        </div>
      </footer>
    </div>
  );
}
