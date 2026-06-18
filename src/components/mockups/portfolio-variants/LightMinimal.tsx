import React from "react";
import { ArrowRight, BarChart3, Globe, ExternalLink, Briefcase, Award, TrendingUp, CheckCircle2 } from "lucide-react";

export function LightMinimal() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A] font-sans selection:bg-[#0F5156] selection:text-white pb-24">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFDFD]/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <div className="text-sm font-semibold tracking-wider uppercase text-[#0F5156]">MA.</div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#about" className="hover:text-[#0F5156] transition-colors">About</a>
          <a href="#results" className="hover:text-[#0F5156] transition-colors">Results</a>
          <a href="#experience" className="hover:text-[#0F5156] transition-colors">Experience</a>
          <a href="https://www.linkedin.com/in/moustafaaletreby/" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[#0F5156] transition-colors">
            LinkedIn <ExternalLink size={14} />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-16 items-center">
        <div className="flex-1 space-y-8 relative z-10">
          <div>
            <h2 className="text-[#0F5156] font-semibold tracking-widest uppercase text-sm mb-4">Marketing Professional</h2>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              Moustafa <br className="hidden md:block"/> Al Etreby
            </h1>
          </div>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
            I'm a marketing professional with over a decade of experience in crafting and executing strategies aligned with business objectives. My expertise spans social media advertising, Google Ads, and developing marketing plans that maximise the potential of each channel.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <div className="px-5 py-3 bg-[#1A1A1A] text-white rounded-sm text-sm font-medium">
              14+ Years Experience
            </div>
            <div className="px-5 py-3 bg-gray-100 text-[#1A1A1A] rounded-sm text-sm font-medium flex items-center gap-2">
              <Globe size={16} className="text-[#0F5156]" />
              Global Markets
            </div>
          </div>
        </div>

        <div className="flex-1 w-full lg:w-auto relative">
          <div className="aspect-[4/3] rounded-md overflow-hidden relative group">
            <div className="absolute inset-0 bg-[#0F5156]/10 mix-blend-multiply z-10 group-hover:bg-transparent transition-all duration-700"></div>
            <img 
              src="/__mockup/images/abstract-hero.png" 
              alt="Abstract Geometric Hero" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#0F5156]/5 rounded-full blur-3xl -z-10"></div>
        </div>
      </header>

      {/* Results at a Glance */}
      <section id="results" className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Results at a Glance</h2>
            <p className="text-gray-500 max-w-2xl">Proven track record of driving exceptional growth, optimising acquisition costs, and leading high-impact digital campaigns across global markets.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 border border-gray-100 shadow-sm rounded-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#0F5156]/10 rounded-sm flex items-center justify-center mb-6 text-[#0F5156]">
                <TrendingUp size={24} />
              </div>
              <div className="text-4xl font-bold mb-2 text-[#1A1A1A]">+4,409%</div>
              <div className="text-sm text-gray-500 font-medium">ROMI achieved for ASRS Ltd (UK)</div>
            </div>
            
            <div className="bg-white p-8 border border-gray-100 shadow-sm rounded-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#0F5156]/10 rounded-sm flex items-center justify-center mb-6 text-[#0F5156]">
                <BarChart3 size={24} />
              </div>
              <div className="text-4xl font-bold mb-2 text-[#1A1A1A]">200%</div>
              <div className="text-sm text-gray-500 font-medium">Sales increase for blu, CPA dropped to $7</div>
            </div>

            <div className="bg-white p-8 border border-gray-100 shadow-sm rounded-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#0F5156]/10 rounded-sm flex items-center justify-center mb-6 text-[#0F5156]">
                <Award size={24} />
              </div>
              <div className="text-2xl font-bold mb-2 text-[#1A1A1A] leading-tight">Netflix<br/>Debut</div>
              <div className="text-sm text-gray-500 font-medium mt-3">Launched 1st Egyptian doc "Lift Like a Girl"</div>
            </div>

            <div className="bg-white p-8 border border-gray-100 shadow-sm rounded-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#0F5156]/10 rounded-sm flex items-center justify-center mb-6 text-[#0F5156]">
                <CheckCircle2 size={24} />
              </div>
              <div className="text-4xl font-bold mb-2 text-[#1A1A1A]">85%</div>
              <div className="text-sm text-gray-500 font-medium">ArtCity units sold via digital campaigns</div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Case Studies */}
      <section id="experience" className="py-24 max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/3">
            <h2 className="text-3xl font-bold tracking-tight mb-8 sticky top-24">Professional Experience</h2>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2 mb-4">Core Expertise</h3>
              <ul className="space-y-3">
                {['Social Media Advertising', 'Google Ads', 'SEO', 'LinkedIn B2B', 'CRM & Digital Ecosystems', 'Lead Generation', 'Marketing Strategy', 'B2B & B2C'].map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-600 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0F5156]"></span>
                    {skill}
                  </li>
                ))}
              </ul>
              
              <h3 className="text-lg font-semibold border-b pb-2 mt-8 mb-4">Markets</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Arabian Gulf, North Africa, Malaysia, Turkey, China, USA, UK
              </p>
            </div>
          </div>

          <div className="w-full lg:w-2/3 space-y-12">
            {/* Exp 1 */}
            <div className="group border-l-2 border-gray-100 pl-8 hover:border-[#0F5156] transition-colors relative">
              <div className="absolute w-3 h-3 bg-white border-2 border-gray-200 rounded-full -left-[7px] top-1.5 group-hover:border-[#0F5156] transition-colors"></div>
              <div className="text-sm text-gray-400 mb-1 font-medium">2023 - Present</div>
              <h3 className="text-xl font-bold mb-1">Marketing Manager <span className="text-gray-400 font-normal">at ASRS Ltd (UK)</span></h3>
              <p className="text-[#0F5156] text-sm font-medium mb-4">Structural Repairs B2B</p>
              <p className="text-gray-600 mb-4">Delivered +4,409.7% ROMI and led SEO to #1 rankings. Built a complete digital ecosystem and CRM from scratch, implementing comprehensive Google Ads, LinkedIn, and content strategies.</p>
            </div>

            {/* Exp 2 */}
            <div className="group border-l-2 border-gray-100 pl-8 hover:border-[#0F5156] transition-colors relative">
              <div className="absolute w-3 h-3 bg-white border-2 border-gray-200 rounded-full -left-[7px] top-1.5 group-hover:border-[#0F5156] transition-colors"></div>
              <div className="text-sm text-gray-400 mb-1 font-medium">June - Sept 2020</div>
              <h3 className="text-xl font-bold mb-1">Arab States Digital Marketing Manager <span className="text-gray-400 font-normal">at UNDRR</span></h3>
              <p className="text-gray-600 mb-4">Led the digital marketing team for the United Nations Office for Disaster Risk Reduction in the Arab States region.</p>
            </div>

            {/* Exp 3 */}
            <div className="group border-l-2 border-gray-100 pl-8 hover:border-[#0F5156] transition-colors relative">
              <div className="absolute w-3 h-3 bg-white border-2 border-gray-200 rounded-full -left-[7px] top-1.5 group-hover:border-[#0F5156] transition-colors"></div>
              <div className="text-sm text-gray-400 mb-1 font-medium">Project</div>
              <h3 className="text-xl font-bold mb-1">Digital Campaign Manager <span className="text-gray-400 font-normal">at Lift Like a Girl</span></h3>
              <p className="text-gray-600 mb-4">Managed digital campaigns for the award-winning documentary, successfully launching it as the first Egyptian documentary on Netflix.</p>
            </div>

            {/* Exp 4 */}
            <div className="group border-l-2 border-gray-100 pl-8 hover:border-[#0F5156] transition-colors relative">
              <div className="absolute w-3 h-3 bg-white border-2 border-gray-200 rounded-full -left-[7px] top-1.5 group-hover:border-[#0F5156] transition-colors"></div>
              <div className="text-sm text-gray-400 mb-1 font-medium">July 2019 - May 2020</div>
              <h3 className="text-xl font-bold mb-1">Digital Marketing Team Leader <span className="text-gray-400 font-normal">at Jobadge.com</span></h3>
              <p className="text-gray-600 mb-4">Drove recruitment platform growth through culturally-resonant campaigns tailored to the target demographic.</p>
            </div>

            {/* Exp 5 */}
            <div className="group border-l-2 border-gray-100 pl-8 hover:border-[#0F5156] transition-colors relative">
              <div className="absolute w-3 h-3 bg-white border-2 border-gray-200 rounded-full -left-[7px] top-1.5 group-hover:border-[#0F5156] transition-colors"></div>
              <div className="text-sm text-gray-400 mb-1 font-medium">Dec 2017 - June 2019</div>
              <h3 className="text-xl font-bold mb-1">Digital Marketing <span className="text-gray-400 font-normal">at blu (swissblu.com)</span></h3>
              <p className="text-[#0F5156] text-sm font-medium mb-4">UAE, SA, Qatar, UK, Germany</p>
              <p className="text-gray-600 mb-4">Achieved a 200% sales increase and successfully dropped Cost Per Acquisition (CPA) dramatically from $40–75 down to just $7.</p>
            </div>

            {/* Exp 6 & 7 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
              <div className="bg-gray-50 p-6 rounded-sm border border-gray-100">
                <Briefcase size={20} className="mb-4 text-[#0F5156]" />
                <h4 className="font-bold mb-2">Real Estate Portfolio</h4>
                <p className="text-sm text-gray-600">Managed campaigns for EMAAR, DAMAC, Palm Hills, Hyde Park, Dubai Creek. Targeted Europe & GCC.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-sm border border-gray-100">
                <Briefcase size={20} className="mb-4 text-[#0F5156]" />
                <h4 className="font-bold mb-2">Macknmall eCommerce</h4>
                <p className="text-sm text-gray-600">Developed a digital roadmap that successfully resolved cash flow crisis and stabilized operations.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-24 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
        <div>&copy; {new Date().getFullYear()} Moustafa Al Etreby. All rights reserved.</div>
        <a 
          href="https://www.linkedin.com/in/moustafaaletreby/" 
          target="_blank" 
          rel="noreferrer"
          className="px-6 py-2 bg-[#1A1A1A] text-white rounded-sm hover:bg-[#0F5156] transition-colors font-medium flex items-center gap-2"
        >
          Connect on LinkedIn <ArrowRight size={14} />
        </a>
      </footer>

    </div>
  );
}
