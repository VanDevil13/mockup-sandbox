import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Briefcase, BarChart, Globe2, ChevronRight, TrendingUp } from 'lucide-react';

export function BoldLandscape() {
  return (
    <div className="min-h-screen bg-[#0d0f12] text-[#e8ded1] font-sans antialiased selection:bg-[#d95c33] selection:text-white overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-end pb-24 px-6 md:px-16 pt-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f12] via-[#0d0f12]/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0f12] via-transparent to-transparent z-10" />
          <img 
            src="/__mockup/images/hero-landscape.png" 
            alt="Vast desert landscape" 
            className="w-full h-full object-cover object-bottom opacity-70"
          />
        </div>

        <div className="relative z-20 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d95c33]/10 border border-[#d95c33]/30 text-[#d95c33] rounded-full text-sm font-medium tracking-wide mb-6 uppercase">
              <Globe2 className="w-4 h-4" /> Global Marketing Professional
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] text-white mb-6 uppercase">
              Moustafa <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8a365] to-[#d95c33]">Al Etreby</span>
            </h1>

            <p className="text-lg md:text-2xl text-[#b5a999] max-w-2xl font-light leading-relaxed mb-10">
              Crafting strategies aligned with business objectives. Over a decade of turning social media into the primary lead source across global markets.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="#experience"
                className="px-8 py-4 bg-[#d95c33] hover:bg-[#c14e28] text-white font-bold tracking-wide transition-colors uppercase text-sm flex items-center gap-2"
              >
                View Experience <ChevronRight className="w-4 h-4" />
              </a>
              <a 
                href="https://www.linkedin.com/in/moustafaaletreby/"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 border border-[#e8ded1]/20 hover:border-[#e8ded1]/50 text-[#e8ded1] font-bold tracking-wide transition-colors uppercase text-sm flex items-center gap-2"
              >
                LinkedIn Profile <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="py-24 px-6 md:px-16 border-y border-[#e8ded1]/10 bg-[#121419]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="flex flex-col">
              <div className="text-[#00b3b3] mb-4"><TrendingUp className="w-8 h-8" /></div>
              <h3 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">+4,409%</h3>
              <p className="text-[#b5a999] font-medium uppercase tracking-widest text-xs mb-2">ROMI Achieved</p>
              <p className="text-[#7a7161] text-sm">For ASRS Ltd (UK) through digital ecosystem build</p>
            </div>
            
            <div className="flex flex-col">
              <div className="text-[#d95c33] mb-4"><BarChart className="w-8 h-8" /></div>
              <h3 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">200%</h3>
              <p className="text-[#b5a999] font-medium uppercase tracking-widest text-xs mb-2">Sales Increase</p>
              <p className="text-[#7a7161] text-sm">For blu across multiple international markets</p>
            </div>

            <div className="flex flex-col">
              <div className="text-[#e8a365] mb-4"><TrendingUp className="w-8 h-8" /></div>
              <h3 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">$7</h3>
              <p className="text-[#b5a999] font-medium uppercase tracking-widest text-xs mb-2">Cost Per Action</p>
              <p className="text-[#7a7161] text-sm">Dropped from $40-75 for blu accounts</p>
            </div>

            <div className="flex flex-col">
              <div className="text-[#00b3b3] mb-4"><BarChart className="w-8 h-8" /></div>
              <h3 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">85%</h3>
              <p className="text-[#b5a999] font-medium uppercase tracking-widest text-xs mb-2">Units Sold</p>
              <p className="text-[#7a7161] text-sm">ArtCity compound units via digital campaigns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-32 px-6 md:px-16 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d95c33]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">Global <br/>Reach</h2>
            <p className="text-[#b5a999] leading-relaxed">
              Operating seamlessly across diverse cultural landscapes and international markets. Expertise in tailoring strategies that resonate locally while maintaining global brand consistency.
            </p>
          </div>
          
          <div className="lg:w-2/3 w-full">
            <div className="flex flex-wrap gap-4">
              {['Arabian Gulf', 'North Africa', 'Malaysia', 'Turkey', 'China', 'USA', 'UK'].map((market) => (
                <div key={market} className="px-6 py-4 bg-[#1a1d24] border border-[#2a2e39] text-[#e8ded1] flex items-center gap-3 font-bold uppercase tracking-wide text-sm hover:border-[#00b3b3] transition-colors">
                  <MapPin className="w-4 h-4 text-[#00b3b3]" />
                  {market}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-32 px-6 md:px-16 bg-[#0a0b0d]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Career <br/>Trajectory</h2>
            <div className="text-[#d95c33] font-bold uppercase tracking-widest text-sm flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> 14+ Years Experience
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Exp 1 */}
            <div className="bg-[#121419] p-8 border border-[#1a1d24] hover:border-[#d95c33]/50 transition-colors group">
              <div className="text-[#00b3b3] text-sm font-bold tracking-widest uppercase mb-4">2023 - Present</div>
              <h3 className="text-xl font-black text-white uppercase mb-1 group-hover:text-[#d95c33] transition-colors">Marketing Manager</h3>
              <div className="text-[#b5a999] font-medium mb-6">ASRS Ltd (UK)</div>
              <p className="text-[#7a7161] text-sm leading-relaxed">
                Achieved +4,409.7% ROMI. Built digital ecosystem & CRM from scratch; spearheaded Google Ads, LinkedIn, and SEO to reach #1 rankings.
              </p>
            </div>

            {/* Exp 2 */}
            <div className="bg-[#121419] p-8 border border-[#1a1d24] hover:border-[#d95c33]/50 transition-colors group">
              <div className="text-[#00b3b3] text-sm font-bold tracking-widest uppercase mb-4">June - Sept 2020</div>
              <h3 className="text-xl font-black text-white uppercase mb-1 group-hover:text-[#d95c33] transition-colors">Digital Marketing Manager</h3>
              <div className="text-[#b5a999] font-medium mb-6">United Nations (UNDRR) - Arab States</div>
              <p className="text-[#7a7161] text-sm leading-relaxed">
                Directed digital marketing initiatives across the Arab States region to promote disaster risk reduction strategies.
              </p>
            </div>

            {/* Exp 3 */}
            <div className="bg-[#121419] p-8 border border-[#1a1d24] hover:border-[#d95c33]/50 transition-colors group">
              <div className="text-[#00b3b3] text-sm font-bold tracking-widest uppercase mb-4">Netflix Documentary</div>
              <h3 className="text-xl font-black text-white uppercase mb-1 group-hover:text-[#d95c33] transition-colors">Digital Campaign Manager</h3>
              <div className="text-[#b5a999] font-medium mb-6">Lift Like a Girl</div>
              <p className="text-[#7a7161] text-sm leading-relaxed">
                Managed the digital campaign for the first Egyptian documentary to be featured on Netflix, driving massive awareness.
              </p>
            </div>
            
            {/* Exp 4 */}
            <div className="bg-[#121419] p-8 border border-[#1a1d24] hover:border-[#d95c33]/50 transition-colors group">
              <div className="text-[#00b3b3] text-sm font-bold tracking-widest uppercase mb-4">2019 - 2020</div>
              <h3 className="text-xl font-black text-white uppercase mb-1 group-hover:text-[#d95c33] transition-colors">Digital Marketing Team Lead</h3>
              <div className="text-[#b5a999] font-medium mb-6">Jobadge.com</div>
              <p className="text-[#7a7161] text-sm leading-relaxed">
                Led a high-performing digital marketing team to increase platform engagement and user acquisition metrics.
              </p>
            </div>

            {/* Exp 5 */}
            <div className="bg-[#121419] p-8 border border-[#1a1d24] hover:border-[#d95c33]/50 transition-colors group">
              <div className="text-[#00b3b3] text-sm font-bold tracking-widest uppercase mb-4">2017 - 2019</div>
              <h3 className="text-xl font-black text-white uppercase mb-1 group-hover:text-[#d95c33] transition-colors">Marketing Manager</h3>
              <div className="text-[#b5a999] font-medium mb-6">blu (swissblu.com)</div>
              <p className="text-[#7a7161] text-sm leading-relaxed">
                Drove 200% sales increase across UAE, SA, Qatar, UK, and Germany. Dropped CPA from $40-75 down to $7.
              </p>
            </div>

            {/* Exp 6 & 7 */}
            <div className="bg-gradient-to-br from-[#1a1d24] to-[#121419] p-8 border border-[#2a2e39] flex flex-col justify-center">
              <h3 className="text-lg font-black text-white uppercase mb-4 border-b border-[#2a2e39] pb-4">Additional Key Roles</h3>
              
              <div className="mb-4">
                <div className="text-[#e8ded1] font-bold mb-1">Real Estate Portfolio</div>
                <div className="text-[#7a7161] text-sm">Dubai & Egypt (EMAAR, DAMAC, Palm Hills, Hyde Park)</div>
              </div>
              
              <div>
                <div className="text-[#e8ded1] font-bold mb-1">Macknmall (eCommerce)</div>
                <div className="text-[#7a7161] text-sm">Digital roadmap resolved cash flow crisis</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24 px-6 md:px-16 border-t border-[#1a1d24]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] text-[#00b3b3] uppercase mb-10">Core Capabilities</h2>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'Social Media Advertising', 'Google Ads', 'SEO', 'LinkedIn B2B', 
              'CRM & Digital Ecosystems', 'Lead Generation', 'Marketing Strategy', 'B2B & B2C'
            ].map(skill => (
              <span key={skill} className="px-5 py-3 bg-transparent border border-[#e8ded1]/10 text-[#b5a999] hover:text-white hover:border-[#d95c33] transition-colors cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-16 bg-[#0a0b0d] border-t border-[#1a1d24] text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="text-2xl font-black text-white uppercase tracking-tighter mb-1">Moustafa Al Etreby</div>
            <div className="text-[#7a7161] text-sm">Marketing Professional</div>
          </div>
          
          <a 
            href="https://www.linkedin.com/in/moustafaaletreby/"
            target="_blank"
            rel="noreferrer"
            className="text-[#00b3b3] hover:text-[#d95c33] font-bold uppercase tracking-widest text-sm transition-colors"
          >
            Connect on LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
