import React from "react";
import { ArrowRight, Globe, TrendingUp, Award, Target, Briefcase } from "lucide-react";

export function BoldAccent() {
  return (
    <div className="min-h-screen bg-[#051024] text-white font-sans selection:bg-[#FF5F1F] selection:text-white overflow-hidden">
      {/* Inline Styles for Custom CSS animations to avoid index.css */}
      <style>{`
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulseBorder {
          0% { border-color: rgba(255, 95, 31, 0.2); }
          50% { border-color: rgba(255, 95, 31, 1); }
          100% { border-color: rgba(255, 95, 31, 0.2); }
        }
        .animate-slide-up {
          animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-scale-in {
          animation: scaleIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        
        .glass-panel {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference p-6 flex justify-between items-center">
        <div className="font-black text-xl tracking-tighter uppercase text-white">M.A.E.</div>
        <div className="flex gap-6 font-bold text-sm tracking-widest uppercase">
          <a href="#about" className="hover:text-[#FF5F1F] transition-colors">About</a>
          <a href="#work" className="hover:text-[#FF5F1F] transition-colors">Work</a>
          <a href="#contact" className="hover:text-[#FF5F1F] transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 px-6 md:px-12 lg:px-24">
        {/* Background Image / Graphic Elements */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="/__mockup/images/bold-accent-hero.png" 
            alt="Hero abstract" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051024]/50 via-[#051024]/80 to-[#051024]"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-start opacity-0 animate-slide-up">
          <div className="inline-block bg-[#FF5F1F] text-white px-4 py-2 font-bold tracking-widest uppercase text-sm mb-8 animate-scale-in delay-100">
            Marketing Professional
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[9rem] leading-[0.85] font-black tracking-tighter uppercase mb-6">
            Moustafa <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Al Etreby
            </span>
          </h1>
          
          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-2xl opacity-0 animate-slide-up delay-300">
            <p className="text-xl md:text-2xl text-gray-300 font-medium leading-relaxed border-l-4 border-[#FF5F1F] pl-6">
              Commanding 14+ years of expertise in high-impact social media advertising, Google Ads, and full-funnel marketing strategies.
            </p>
          </div>
        </div>
      </section>

      {/* Bio / About Section */}
      <section id="about" className="py-24 px-6 md:px-12 lg:px-24 bg-[#0A1734] relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6">
                The <br/><span className="text-[#FF5F1F]">Objective</span>
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-2xl md:text-4xl leading-snug font-bold text-gray-300">
                "I'm a marketing professional with over a decade of experience in crafting and executing strategies aligned with business objectives. My expertise spans social media advertising, Google Ads, and developing marketing plans that maximise the potential of each channel."
              </p>
              <p className="text-lg md:text-xl text-gray-400 mt-8 max-w-3xl">
                A key strength is identifying opportunities to engage qualified customers, making social media a primary lead source for all accounts I've worked on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 md:px-12 lg:px-24 bg-[#FF5F1F]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/20">
          
          <div className="p-6 text-center md:text-left">
            <TrendingUp className="w-12 h-12 text-white mb-4 mx-auto md:mx-0 opacity-80" />
            <div className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter">+4,409%</div>
            <div className="text-white/80 font-bold uppercase tracking-widest text-sm">ROMI (ASRS Ltd)</div>
          </div>

          <div className="p-6 text-center md:text-left">
            <Target className="w-12 h-12 text-white mb-4 mx-auto md:mx-0 opacity-80" />
            <div className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter">$7</div>
            <div className="text-white/80 font-bold uppercase tracking-widest text-sm">CPA Drop for blu</div>
          </div>

          <div className="p-6 text-center md:text-left">
            <Award className="w-12 h-12 text-white mb-4 mx-auto md:mx-0 opacity-80" />
            <div className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter">Netflix</div>
            <div className="text-white/80 font-bold uppercase tracking-widest text-sm">1st Egyptian Doc</div>
          </div>

          <div className="p-6 text-center md:text-left">
            <Briefcase className="w-12 h-12 text-white mb-4 mx-auto md:mx-0 opacity-80" />
            <div className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter">85%</div>
            <div className="text-white/80 font-bold uppercase tracking-widest text-sm">ArtCity Units Sold</div>
          </div>

        </div>
      </section>

      {/* Work / Experience Section */}
      <section id="work" className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
              Track <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5F1F] to-[#FFA07A]">Record</span>
            </h2>
            <div className="text-gray-400 font-bold tracking-widest uppercase mt-4 md:mt-0">14+ Years Experience</div>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {/* Case Study 1 */}
            <div className="glass-panel group p-8 md:p-12 border-l-8 border-l-[#FF5F1F] hover:bg-[#0A1734] transition-all duration-300 cursor-default">
              <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white group-hover:text-[#FF5F1F] transition-colors">ASRS Ltd (UK)</h3>
                  <div className="text-xl text-gray-400 font-bold mt-2">Marketing Manager</div>
                </div>
                <div className="bg-white/10 px-4 py-2 self-start font-bold uppercase tracking-widest text-sm text-white">2023 - Present</div>
              </div>
              <p className="text-gray-300 text-lg md:text-xl max-w-4xl leading-relaxed">
                Led SEO to #1 rankings for structural repairs B2B. Built a complete digital ecosystem and CRM from scratch. Executed comprehensive Google Ads, LinkedIn, and content strategies resulting in a massive +4,409.7% ROMI.
              </p>
            </div>

            {/* Case Study 2 */}
            <div className="glass-panel group p-8 md:p-12 border-l-8 border-l-[#3B82F6] hover:bg-[#0A1734] transition-all duration-300 cursor-default">
              <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white group-hover:text-[#3B82F6] transition-colors">United Nations (UNDRR)</h3>
                  <div className="text-xl text-gray-400 font-bold mt-2">Arab States Digital Marketing Manager</div>
                </div>
                <div className="bg-white/10 px-4 py-2 self-start font-bold uppercase tracking-widest text-sm text-white">2020</div>
              </div>
              <p className="text-gray-300 text-lg md:text-xl max-w-4xl leading-relaxed">
                Spearheaded a dedicated team for the UN Office for Disaster Risk Reduction, managing expansive digital campaigns across the Arab States.
              </p>
            </div>

            {/* Case Study 3 */}
            <div className="glass-panel group p-8 md:p-12 border-l-8 border-l-[#EAB308] hover:bg-[#0A1734] transition-all duration-300 cursor-default">
              <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white group-hover:text-[#EAB308] transition-colors">blu (swissblu.com)</h3>
                  <div className="text-xl text-gray-400 font-bold mt-2">Global Digital Marketer</div>
                </div>
                <div className="bg-white/10 px-4 py-2 self-start font-bold uppercase tracking-widest text-sm text-white">2017 - 2019</div>
              </div>
              <p className="text-gray-300 text-lg md:text-xl max-w-4xl leading-relaxed">
                Scaled operations across UAE, Saudi Arabia, Qatar, UK, and Germany. Achieved a 200% sales increase while aggressively optimizing CPA from $75 down to just $7.
              </p>
            </div>

            {/* Minor roles grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              <div className="bg-[#0A1734] p-8 border border-white/5">
                <h4 className="text-xl font-bold uppercase mb-2">Lift Like a Girl</h4>
                <div className="text-[#FF5F1F] font-bold text-sm mb-4">Digital Campaign Manager</div>
                <p className="text-gray-400 text-sm">Award-winning documentary, first Egyptian documentary launched on Netflix.</p>
              </div>
              <div className="bg-[#0A1734] p-8 border border-white/5">
                <h4 className="text-xl font-bold uppercase mb-2">Real Estate Portfolio</h4>
                <div className="text-[#FF5F1F] font-bold text-sm mb-4">Digital Campaigns</div>
                <p className="text-gray-400 text-sm">EMAAR, DAMAC, Palm Hills, Hyde Park. High-value Europe & GCC targeting.</p>
              </div>
              <div className="bg-[#0A1734] p-8 border border-white/5">
                <h4 className="text-xl font-bold uppercase mb-2">Jobadge.com</h4>
                <div className="text-[#FF5F1F] font-bold text-sm mb-4">Team Leader</div>
                <p className="text-gray-400 text-sm">Recruitment platform growth via culturally-resonant campaigns.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach & Skills */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#030914] relative overflow-hidden">
        {/* Decorative huge text */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[15rem] font-black text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
          GLOBAL REACH GLOBAL REACH
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Markets */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <Globe className="w-10 h-10 text-[#FF5F1F]" />
                <h3 className="text-4xl font-black uppercase tracking-tighter">Markets</h3>
              </div>
              <div className="flex flex-wrap gap-4">
                {['Arabian Gulf', 'North Africa', 'Malaysia', 'Turkey', 'China', 'USA', 'UK'].map((market) => (
                  <div key={market} className="px-6 py-3 bg-[#0A1734] border border-[#FF5F1F]/30 text-white font-bold uppercase tracking-widest text-sm hover:bg-[#FF5F1F] hover:text-white transition-colors cursor-default">
                    {market}
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <Target className="w-10 h-10 text-[#3B82F6]" />
                <h3 className="text-4xl font-black uppercase tracking-tighter">Core Skills</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  'Social Media Advertising', 'Google Ads', 'SEO', 
                  'LinkedIn B2B', 'CRM & Digital Ecosystems', 
                  'Lead Generation', 'Marketing Strategy', 'B2B & B2C'
                ].map((skill) => (
                  <div key={skill} className="px-5 py-2 glass-panel text-gray-300 font-bold text-sm uppercase">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-[#FF5F1F] text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-white mb-8">
            Let's Talk
          </h2>
          <p className="text-xl md:text-2xl text-white/90 font-bold mb-12 max-w-2xl">
            Ready to scale your business with strategies that deliver absolute ROI?
          </p>
          <a 
            href="https://www.linkedin.com/in/moustafaaletreby/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 bg-[#051024] text-white px-10 py-5 rounded-none font-black uppercase tracking-widest text-lg hover:bg-white hover:text-[#051024] transition-all"
          >
            Connect on LinkedIn
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </a>
        </div>
      </section>
      
      {/* Bottom bar */}
      <div className="bg-[#030914] py-6 px-6 text-center text-gray-600 font-bold uppercase tracking-widest text-xs">
        © {new Date().getFullYear()} Moustafa Al Etreby. All Rights Reserved.
      </div>
    </div>
  );
}
