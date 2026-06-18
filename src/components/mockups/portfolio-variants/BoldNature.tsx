import React from "react";
import { ArrowRight, Briefcase, ExternalLink, Globe, MapPin, CheckCircle2 } from "lucide-react";

export function BoldNature() {
  return (
    <div className="min-h-screen bg-[#1a2e1d] text-[#f4f1ea] font-sans selection:bg-[#c97a4e] selection:text-white">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/hero-nature.png" 
            alt="Misty forest canopy" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a2e1d]/40 via-[#1a2e1d]/60 to-[#1a2e1d] mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a2e1d] via-[#1a2e1d]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-20">
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both">
            <h2 className="text-[#c97a4e] font-bold tracking-widest uppercase text-sm md:text-base mb-6 border-l-2 border-[#c97a4e] pl-4">
              Marketing Professional
            </h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] text-white mb-8">
              Moustafa <br className="hidden md:block"/>
              <span className="text-[#e2dac6]">Al Etreby</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#d4cbb8] max-w-3xl leading-relaxed mb-12 font-medium">
              I'm a marketing professional with over a decade of experience in crafting and executing strategies aligned with business objectives. 
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <a href="https://www.linkedin.com/in/moustafaaletreby/" target="_blank" rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 bg-[#c97a4e] hover:bg-[#b0673d] text-white px-8 py-4 rounded-none font-bold tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-[#c97a4e]/20">
                Connect on LinkedIn <ArrowRight className="w-5 h-5" />
              </a>
              <div className="flex items-center gap-2 text-[#a8b5a1] font-semibold">
                <Globe className="w-5 h-5" />
                <span>14+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Bio Highlights */}
      <section className="py-24 px-6 md:px-12 bg-[#1a2e1d] relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <h3 className="text-3xl md:text-5xl font-black text-[#e2dac6] leading-tight sticky top-12">
              Transforming <br />
              channels into <br />
              <span className="text-[#c97a4e]">growth engines.</span>
            </h3>
          </div>
          <div className="md:col-span-8">
            <p className="text-2xl md:text-4xl text-[#a8b5a1] font-light leading-snug mb-16">
              My expertise spans social media advertising, Google Ads, and developing marketing plans that maximise the potential of each channel. <strong className="font-bold text-[#f4f1ea]">A key strength is identifying opportunities to engage qualified customers,</strong> making social media a primary lead source for all accounts I've worked on.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[#2a452e] pt-12">
              <div>
                <h4 className="text-[#c97a4e] font-bold uppercase tracking-wider mb-4">Core Markets</h4>
                <p className="text-[#d4cbb8] text-lg font-medium leading-relaxed">
                  Arabian Gulf, North Africa, Malaysia, Turkey, China, USA, UK
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="py-24 bg-[#142417] border-y border-[#2a452e]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
            <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              <div className="text-5xl md:text-7xl font-black text-[#e2dac6]">+4.4k<span className="text-[#c97a4e]">%</span></div>
              <p className="text-[#a8b5a1] text-lg font-medium">ROMI achieved for ASRS Ltd in the UK</p>
            </div>
            <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              <div className="text-5xl md:text-7xl font-black text-[#e2dac6]">200<span className="text-[#c97a4e]">%</span></div>
              <p className="text-[#a8b5a1] text-lg font-medium">Sales increase for blu, dropping CPA to $7</p>
            </div>
            <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <div className="text-5xl md:text-7xl font-black text-[#e2dac6]">1<span className="text-[#c97a4e]">st</span></div>
              <p className="text-[#a8b5a1] text-lg font-medium">Egyptian documentary featured on Netflix</p>
            </div>
            <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
              <div className="text-5xl md:text-7xl font-black text-[#e2dac6]">85<span className="text-[#c97a4e]">%</span></div>
              <p className="text-[#a8b5a1] text-lg font-medium">Of ArtCity units sold via digital campaigns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-24 px-6 md:px-12 bg-[#1a2e1d]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16 border-b border-[#2a452e] pb-8">
            <h2 className="text-4xl md:text-6xl font-black text-[#e2dac6]">Professional Journey</h2>
            <Briefcase className="w-12 h-12 text-[#c97a4e] hidden md:block" />
          </div>

          <div className="space-y-6">
            {/* Exp 1 */}
            <div className="group bg-[#213824] hover:bg-[#26422a] p-8 md:p-12 transition-colors duration-300 border-l-4 border-transparent hover:border-[#c97a4e]">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">ASRS Ltd (UK)</h3>
                  <p className="text-[#c97a4e] text-xl font-medium">Marketing Manager</p>
                </div>
                <div className="text-[#a8b5a1] font-mono text-sm tracking-wider uppercase bg-[#142417] px-4 py-2 rounded-sm inline-block">
                  2023 – Present
                </div>
              </div>
              <p className="text-[#d4cbb8] text-lg leading-relaxed max-w-4xl">
                Achieved +4,409.7% ROMI. Built the entire digital ecosystem and CRM from scratch. Drove Google Ads, LinkedIn campaigns, and achieved #1 SEO rankings.
              </p>
            </div>

            {/* Exp 2 */}
            <div className="group bg-[#213824] hover:bg-[#26422a] p-8 md:p-12 transition-colors duration-300 border-l-4 border-transparent hover:border-[#c97a4e]">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">United Nations (UNDRR) — Arab States</h3>
                  <p className="text-[#c97a4e] text-xl font-medium">Digital Marketing Manager</p>
                </div>
                <div className="text-[#a8b5a1] font-mono text-sm tracking-wider uppercase bg-[#142417] px-4 py-2 rounded-sm inline-block">
                  June – Sept 2020
                </div>
              </div>
            </div>

            {/* Exp 3 */}
            <div className="group bg-[#213824] hover:bg-[#26422a] p-8 md:p-12 transition-colors duration-300 border-l-4 border-transparent hover:border-[#c97a4e]">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Lift Like a Girl — Netflix Documentary</h3>
                  <p className="text-[#c97a4e] text-xl font-medium">Digital Campaign Manager</p>
                </div>
              </div>
              <p className="text-[#d4cbb8] text-lg leading-relaxed max-w-4xl">
                Led the digital campaign for the first Egyptian documentary to be featured on Netflix.
              </p>
            </div>

            {/* Exp 4 & 5 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group bg-[#213824] hover:bg-[#26422a] p-8 md:p-10 transition-colors duration-300 border-l-4 border-transparent hover:border-[#c97a4e]">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Jobadge.com</h3>
                <p className="text-[#c97a4e] text-lg font-medium mb-4">Digital Marketing Team Leader</p>
                <div className="text-[#a8b5a1] font-mono text-sm tracking-wider uppercase mb-4">July 2019 – May 2020</div>
              </div>
              
              <div className="group bg-[#213824] hover:bg-[#26422a] p-8 md:p-10 transition-colors duration-300 border-l-4 border-transparent hover:border-[#c97a4e]">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">blu (swissblu.com)</h3>
                <p className="text-[#c97a4e] text-lg font-medium mb-4">Marketing Manager</p>
                <div className="text-[#a8b5a1] font-mono text-sm tracking-wider uppercase mb-4">Dec 2017 – June 2019</div>
                <p className="text-[#d4cbb8]">Drove a 200% sales increase across UAE, SA, Qatar, UK, and Germany.</p>
              </div>
            </div>

            {/* Exp 6 & 7 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group bg-[#213824] hover:bg-[#26422a] p-8 md:p-10 transition-colors duration-300 border-l-4 border-transparent hover:border-[#c97a4e]">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Real Estate Portfolio</h3>
                <p className="text-[#c97a4e] text-lg font-medium mb-4">Dubai & Egypt</p>
                <p className="text-[#d4cbb8]">Campaigns for EMAAR, DAMAC, Palm Hills, and Hyde Park.</p>
              </div>
              
              <div className="group bg-[#213824] hover:bg-[#26422a] p-8 md:p-10 transition-colors duration-300 border-l-4 border-transparent hover:border-[#c97a4e]">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Macknmall</h3>
                <p className="text-[#c97a4e] text-lg font-medium mb-4">eCommerce</p>
                <p className="text-[#d4cbb8]">Developed a digital roadmap that successfully resolved a cash flow crisis.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24 bg-[#142417] border-t border-[#2a452e]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-[#e2dac6] mb-16">Areas of Expertise</h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              "Social Media Advertising",
              "Google Ads",
              "SEO",
              "LinkedIn B2B",
              "CRM & Digital Ecosystems",
              "Lead Generation",
              "Marketing Strategy",
              "B2B & B2C"
            ].map((skill, i) => (
              <span key={i} className="px-6 py-3 bg-[#1a2e1d] text-[#d4cbb8] border border-[#2a452e] rounded-full text-lg font-medium hover:border-[#c97a4e] hover:text-white transition-colors duration-300 cursor-default shadow-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1b11] py-12 px-6 md:px-12 border-t border-[#1a2e1d]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tighter">Moustafa Al Etreby</h2>
            <p className="text-[#a8b5a1] mt-1">Marketing Professional</p>
          </div>
          
          <a href="https://www.linkedin.com/in/moustafaaletreby/" target="_blank" rel="noopener noreferrer" 
            className="flex items-center gap-2 text-[#e2dac6] hover:text-[#c97a4e] font-semibold transition-colors">
            LinkedIn Profile <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
