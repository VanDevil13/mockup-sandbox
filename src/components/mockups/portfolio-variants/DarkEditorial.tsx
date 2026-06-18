import React from 'react';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';

export function DarkEditorial() {
  return (
    <div className="min-h-screen bg-[#0a0f18] text-slate-200 font-sans selection:bg-amber-600 selection:text-white">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
        {/* Abstract Background */}
        <div 
          className="absolute inset-0 z-0 opacity-40 mix-blend-screen"
          style={{
            backgroundImage: 'url(/__mockup/images/dark-editorial-hero.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f18]/50 via-transparent to-[#0a0f18] z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 pb-20">
          <div className="flex flex-col md:flex-row gap-12 items-start md:items-end justify-between">
            <div className="max-w-3xl">
              <h2 className="text-amber-500 font-mono tracking-[0.2em] text-sm uppercase mb-6">Portfolio</h2>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium text-white leading-[0.9] tracking-tight mb-8">
                Moustafa<br />
                <span className="italic text-slate-400">Al Etreby</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 font-light max-w-2xl leading-relaxed">
                Marketing Professional crafting strategies that convert.
              </p>
            </div>
            
            <div className="flex flex-col gap-6 text-sm font-mono text-slate-400 tracking-wider">
              <div className="flex items-center gap-3">
                <div className="w-8 h-[1px] bg-amber-500" />
                <span>14+ Years Exp.</span>
              </div>
              <div className="flex gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span className="leading-tight">
                  Gulf, N. Africa, Malaysia,<br />
                  Turkey, China, USA, UK
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-24 bg-[#0d131f] border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4 lg:col-span-3">
              <h3 className="text-amber-500 font-mono tracking-[0.2em] text-sm uppercase sticky top-12">The Approach</h3>
            </div>
            <div className="md:col-span-8 lg:col-span-9">
              <p className="text-2xl md:text-4xl font-serif text-white leading-snug lg:leading-normal">
                "I'm a marketing professional with over a decade of experience in crafting and executing strategies aligned with business objectives. My expertise spans social media advertising, Google Ads, and developing marketing plans that maximise the potential of each channel."
              </p>
              <p className="mt-8 text-lg text-slate-400 font-light max-w-3xl leading-relaxed">
                A key strength is identifying opportunities to engage qualified customers, making social media a primary lead source for all accounts I've worked on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h3 className="text-amber-500 font-mono tracking-[0.2em] text-sm uppercase mb-16 text-center">Impact & Metrics</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {[
              { stat: "+4,409.7%", label: "ROMI for ASRS Ltd (UK)" },
              { stat: "200%", label: "Sales increase for blu" },
              { stat: "$7", label: "CPA dropped from $40-75", prefix: "To" },
              { stat: "85%", label: "ArtCity units sold via digital" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center group cursor-default">
                {item.prefix && <span className="text-slate-500 font-mono text-sm mb-2">{item.prefix}</span>}
                <div className="text-5xl md:text-6xl font-serif text-white mb-4 group-hover:text-amber-400 transition-colors duration-500 animate-pulse">
                  {item.stat}
                </div>
                <div className="h-[1px] w-12 bg-amber-500/30 mb-4 group-hover:w-full group-hover:bg-amber-500 transition-all duration-700 ease-out" />
                <p className="text-sm font-sans tracking-wide text-slate-400 uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies / Experience */}
      <section className="py-32 bg-[#0d131f] border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
            <div>
              <h3 className="text-amber-500 font-mono tracking-[0.2em] text-sm uppercase mb-6">Track Record</h3>
              <h2 className="text-5xl md:text-7xl font-serif text-white">Selected Work</h2>
            </div>
            <div className="w-24 h-[1px] bg-slate-700" />
          </div>

          <div className="flex flex-col">
            {[
              {
                role: "Marketing Manager",
                company: "ASRS Ltd (UK)",
                date: "2023–Present",
                desc: "Structural Repairs B2B. Achieved +4,409.7% ROMI; led SEO to #1 rankings; built digital ecosystem and CRM from scratch; comprehensive Google Ads, LinkedIn, and content strategy."
              },
              {
                role: "Arab States Digital Marketing Manager",
                company: "United Nations (UNDRR)",
                date: "June–Sept 2020",
                desc: "Led team for UN Office for Disaster Risk Reduction, crafting impactful communications for the Arab region."
              },
              {
                role: "Digital Campaign Manager",
                company: "Lift Like a Girl",
                date: "Documentary",
                desc: "Managed digital strategy for the award-winning feature, marking the first Egyptian documentary on Netflix."
              },
              {
                role: "Digital Marketing Team Leader",
                company: "Jobadge.com",
                date: "July 2019–May 2020",
                desc: "Drove recruitment platform growth through culturally-resonant campaigns."
              },
              {
                role: "Digital Marketing Manager",
                company: "blu (swissblu.com)",
                date: "Dec 2017–June 2019",
                desc: "Targeted UAE, SA, Qatar, UK, and Germany. Increased sales by 200% and reduced CPA from $40–75 down to $7."
              },
              {
                role: "Digital Specialist",
                company: "Real Estate Portfolio",
                date: "Dubai & Egypt",
                desc: "Executed digital campaigns targeting Europe & GCC for EMAAR, DAMAC, Palm Hills, Hyde Park, Dubai Creek."
              },
              {
                role: "Digital Strategist",
                company: "Macknmall",
                date: "eCommerce",
                desc: "Resolved critical cash flow crisis by restructuring the entire digital roadmap."
              }
            ].map((job, i) => (
              <div 
                key={i} 
                className="group border-t border-slate-800/50 py-12 flex flex-col lg:flex-row gap-8 lg:gap-16 hover:bg-slate-800/10 transition-colors duration-500"
              >
                <div className="lg:w-1/4 shrink-0 flex flex-col justify-between">
                  <span className="text-amber-500 font-mono text-sm mb-4">{job.date}</span>
                  <span className="text-slate-500 uppercase tracking-widest text-xs font-bold">{job.company}</span>
                </div>
                <div className="lg:w-1/2">
                  <h4 className="text-3xl font-serif text-white mb-4 group-hover:text-amber-400 transition-colors">{job.role}</h4>
                  <p className="text-slate-400 font-light leading-relaxed">
                    {job.desc}
                  </p>
                </div>
                <div className="lg:w-1/4 flex justify-end items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-12 h-12 rounded-full border border-amber-500/30 flex items-center justify-center text-amber-500">
                    <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                  </div>
                </div>
              </div>
            ))}
            <div className="border-t border-slate-800/50" />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="text-amber-500 font-mono tracking-[0.2em] text-sm uppercase mb-12">Core Competencies</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {["Social Media Advertising", "Google Ads", "SEO", "LinkedIn B2B", "CRM & Digital Ecosystems", "Lead Generation", "Marketing Strategy", "B2B & B2C"].map((skill, i) => (
                <span 
                  key={i} 
                  className="px-6 py-3 border border-slate-700/50 rounded-full text-slate-300 font-light hover:border-amber-500/50 hover:bg-amber-500/5 transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800/50 bg-[#06090e]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-serif text-2xl text-white">M.A.</div>
          
          <a 
            href="https://www.linkedin.com/in/moustafaaletreby/" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 text-sm font-mono uppercase tracking-widest text-slate-400 hover:text-amber-400 transition-colors"
          >
            LinkedIn Profile
            <ExternalLink className="w-4 h-4" />
          </a>
          
          <div className="text-sm text-slate-600 font-light">
            © {new Date().getFullYear()} All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
