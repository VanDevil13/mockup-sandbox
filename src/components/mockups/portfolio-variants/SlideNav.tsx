import React, { useEffect, useState, useRef } from "react";
import { Home, User, Briefcase, BarChart, Video, Mail, MapPin, ChevronRight, ExternalLink } from "lucide-react";

const SECTIONS = [
  { id: "hero", icon: Home, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "results", icon: BarChart, label: "Results" },
  { id: "work", icon: Briefcase, label: "Experience" },
  { id: "video", icon: Video, label: "Video Reel" },
  { id: "skills", icon: User, label: "Skills" }, // replaced icon
  { id: "contact", icon: Mail, label: "Contact" },
];

export function SlideNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#0A2626] font-sans selection:bg-[#1A4F4F] selection:text-[#FFFDF9] flex overflow-hidden">
      {/* FIXED SIDEBAR */}
      <nav className="fixed left-0 top-0 bottom-0 w-16 sm:w-20 bg-[#0A2626]/95 backdrop-blur-md z-50 flex flex-col items-center justify-center py-8 border-r border-[#1A4F4F]/30 shadow-2xl">
        <div className="flex-1 flex flex-col justify-center space-y-6 sm:space-y-8">
          {SECTIONS.map(({ id, icon: Icon, label }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`group relative p-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? "bg-[#D4A373] text-[#0A2626] shadow-[0_0_15px_rgba(212,163,115,0.4)]" 
                    : "text-[#FFFDF9]/60 hover:text-[#FFFDF9] hover:bg-[#1A4F4F]"
                }`}
                title={label}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                
                {/* Tooltip */}
                <span className="absolute left-full ml-4 px-3 py-1.5 bg-[#0A2626] text-[#FFFDF9] text-xs font-medium rounded opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap shadow-lg border border-[#1A4F4F]">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-16 sm:ml-20 h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth bg-[#FFFDF9]">
        
        {/* SECTION 1: HERO */}
        <section id="hero" className="h-screen w-full snap-start relative flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="/__mockup/images/hero-england.png" 
              alt="English coastal cliffs" 
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A2626]/60 via-[#0A2626]/40 to-[#0A2626] backdrop-blur-[2px]" />
          </div>
          
          <div className="relative z-10 w-full max-w-5xl mx-auto px-8 sm:px-12 flex flex-col items-center text-center">
            <div className="space-y-6 mb-16">
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-[#FFFDF9] tracking-tight leading-none">
                MOUSTAFA <br className="hidden sm:block"/> AL ETREBY
              </h1>
              <p className="text-[#D4A373] text-xl sm:text-2xl font-medium tracking-wide uppercase">
                Marketing Professional &middot; 14+ Years Experience
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8">
              {SECTIONS.slice(1).map(({ id, icon: Icon, label }) => (
                <button
                  key={`hero-btn-${id}`}
                  onClick={() => scrollToSection(id)}
                  className="flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#FFFDF9]/10 hover:bg-[#D4A373] text-[#FFFDF9] hover:text-[#0A2626] backdrop-blur-md transition-all duration-300 border border-[#FFFDF9]/20 hover:border-[#D4A373] hover:scale-105 group"
                >
                  <Icon size={24} className="mb-2 transition-transform group-hover:-translate-y-1" />
                  <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT */}
        <section id="about" className="h-screen w-full snap-start relative flex bg-[#FFFDF9]">
          <div className="hidden lg:block w-5/12 h-full relative">
            <img 
              src="/__mockup/images/about-nature.png" 
              alt="Forest path" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0A2626]/20" />
          </div>
          <div className="w-full lg:w-7/12 h-full flex items-center px-8 sm:px-16 lg:px-24">
            <div className="max-w-2xl space-y-8">
              <h2 className="text-4xl sm:text-5xl font-bold text-[#0A2626] tracking-tight flex items-center gap-4">
                <span className="w-12 h-1 bg-[#D4A373]" />
                About Me
              </h2>
              <p className="text-xl sm:text-2xl text-[#1A4F4F] leading-relaxed font-light">
                "I'm a marketing professional with over a decade of experience crafting strategies aligned with business objectives. My expertise spans social media advertising, Google Ads, and developing marketing plans that maximise the potential of each channel."
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[#1A4F4F]/10">
                <div>
                  <h3 className="text-sm font-bold text-[#D4A373] uppercase tracking-wider mb-2">Based In</h3>
                  <p className="text-[#0A2626] font-medium flex items-center gap-2">
                    <MapPin size={18} className="text-[#1A4F4F]" />
                    Global Markets
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#D4A373] uppercase tracking-wider mb-2">Focus</h3>
                  <p className="text-[#0A2626] font-medium">Digital Strategy & Growth</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: RESULTS */}
        <section id="results" className="h-screen w-full snap-start relative flex items-center justify-center bg-[#0A2626] overflow-hidden">
          {/* Starfield / Dot Texture */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#FFFDF9 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2626] via-transparent to-[#0A2626] opacity-80" />
          
          <div className="relative z-10 w-full max-w-6xl mx-auto px-8 sm:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { stat: "+4,409.7%", label: "ROMI (ASRS Ltd)" },
              { stat: "200%", label: "Sales Increase (blu)" },
              { stat: "1st", label: "Egyptian Doc on Netflix" },
              { stat: "85%", label: "Real Estate Units Sold Digitally" }
            ].map((item, i) => (
              <div key={i} className="bg-[#1A4F4F]/40 backdrop-blur-md border border-[#2A6F6F]/50 p-8 rounded-2xl flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300 hover:border-[#D4A373]/50 hover:bg-[#1A4F4F]/60 shadow-xl">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#D4A373] mb-4 tracking-tighter group-hover:scale-110 transition-transform duration-500">
                  {item.stat}
                </span>
                <span className="text-[#FFFDF9] font-medium text-sm sm:text-base leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: WORK (Experience) */}
        <section id="work" className="min-h-screen w-full snap-start py-20 px-8 sm:px-16 flex flex-col justify-center bg-[#F4F1EA]">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0A2626] tracking-tight flex items-center gap-4 mb-16">
              <span className="w-12 h-1 bg-[#1A4F4F]" />
              Experience
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  company: "ASRS Ltd (UK)",
                  role: "Marketing Manager",
                  period: "2023–Present",
                  desc: "+4,409.7% ROMI; built digital ecosystem & CRM from scratch; Google Ads, LinkedIn, SEO #1 rankings"
                },
                {
                  company: "United Nations UNDRR",
                  role: "Arab States Digital Marketing Manager",
                  period: "June–Sept 2020",
                  desc: "Led digital marketing initiatives across the Arab States region."
                },
                {
                  company: "Lift Like a Girl",
                  role: "Digital Campaign Manager",
                  period: "Netflix Documentary",
                  desc: "First Egyptian doc on Netflix. Managed comprehensive digital campaign."
                },
                {
                  company: "Jobadge.com",
                  role: "Digital Marketing Team Leader",
                  period: "July 2019–May 2020",
                  desc: "Spearheaded digital marketing strategies and team leadership."
                },
                {
                  company: "blu (swissblu.com)",
                  role: "UAE/SA/Qatar/UK/Germany",
                  period: "Previous",
                  desc: "200% sales increase, CPA reduced from $40 to $7."
                },
                {
                  company: "Real Estate (Dubai & Egypt)",
                  role: "EMAAR, DAMAC, Palm Hills, Hyde Park",
                  period: "Previous",
                  desc: "Managed high-value property campaigns across multiple top-tier developers."
                },
                {
                  company: "Macknmall",
                  role: "eCommerce",
                  period: "Previous",
                  desc: "Digital roadmap resolved critical cash flow crisis."
                }
              ].map((job, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-[#0A2626]/5 hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
                  <div className="mb-auto">
                    <span className="inline-block px-3 py-1 bg-[#F4F1EA] text-[#1A4F4F] text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                      {job.period}
                    </span>
                    <h3 className="text-xl font-bold text-[#0A2626] mb-1">{job.company}</h3>
                    <p className="text-[#D4A373] font-medium mb-4">{job.role}</p>
                    <p className="text-[#4A5D5D] text-sm leading-relaxed">{job.desc}</p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight size={20} className="text-[#D4A373]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: VIDEO REEL */}
        <section id="video" className="min-h-screen w-full snap-start py-20 px-8 sm:px-16 flex flex-col justify-center bg-[#0A2626] text-[#FFFDF9]">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight flex items-center gap-4 mb-16">
              <span className="w-12 h-1 bg-[#D4A373]" />
              Campaign Highlights
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-[#1A4F4F]">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?controls=0" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Digital Strategy Overview</h3>
                  <p className="text-[#A0B2B2]">Highlighting key successes in digital ecosystems and targeted campaigns.</p>
                </div>
              </div>
              
              <div className="space-y-6 lg:mt-24">
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-[#1A4F4F]">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?controls=0" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Brand Storytelling</h3>
                  <p className="text-[#A0B2B2]">Crafting narratives that resonate and drive measurable conversion.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: SKILLS */}
        <section id="skills" className="min-h-[70vh] w-full snap-start py-20 px-8 sm:px-16 flex flex-col justify-center bg-[#FFFDF9]">
          <div className="max-w-4xl mx-auto w-full text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0A2626] tracking-tight mb-16 inline-flex items-center gap-4">
              Core Competencies
            </h2>
            
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "Social Media Ads", 
                "Google Ads", 
                "SEO", 
                "LinkedIn B2B", 
                "CRM & Digital Ecosystems", 
                "Lead Generation", 
                "B2B & B2C Strategy"
              ].map((skill, i) => (
                <span 
                  key={i} 
                  className="px-6 py-4 bg-[#F4F1EA] text-[#1A4F4F] font-bold text-lg sm:text-xl rounded-2xl shadow-sm border border-[#E5E0D5] hover:bg-[#0A2626] hover:text-[#FFFDF9] hover:border-[#0A2626] transition-colors duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: CONTACT */}
        <section id="contact" className="min-h-[80vh] w-full snap-start py-20 px-8 sm:px-16 flex flex-col justify-center bg-[#1A4F4F] text-[#FFFDF9] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A373] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-5xl sm:text-7xl font-black tracking-tight mb-8">
                Let's <br/>Connect.
              </h2>
              <a 
                href="https://www.linkedin.com/in/moustafaaletreby/" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-[#D4A373] text-[#0A2626] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFFDF9] transition-colors duration-300"
              >
                Connect on LinkedIn
                <ExternalLink size={20} />
              </a>
            </div>
            
            <div className="bg-[#0A2626]/50 p-10 rounded-3xl backdrop-blur-sm border border-[#FFFDF9]/10">
              <h3 className="text-xl font-bold mb-6 text-[#D4A373]">Active Markets</h3>
              <ul className="space-y-4">
                {["Arabian Gulf", "North Africa", "Malaysia", "Turkey", "China", "USA", "UK"].map((market, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4A373]" />
                    {market}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="absolute bottom-8 left-0 right-0 text-center text-[#FFFDF9]/40 text-sm pl-16 sm:pl-20">
            &copy; {new Date().getFullYear()} Moustafa Al Etreby. All rights reserved.
          </div>
        </section>

      </main>
    </div>
  );
}
