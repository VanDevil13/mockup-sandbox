import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Menu, X, ChevronRight, ExternalLink } from 'lucide-react';

const sections = [
  { id: 'hero', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'results', name: 'Results' },
  { id: 'work', name: 'Work' },
  { id: 'reel', name: 'Reel' },
  { id: 'skills', name: 'Skills' },
  { id: 'contact', name: 'Contact' }
];

export function ImmersiveScroll() {
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const scrollPosition = containerRef.current.scrollTop;
      const windowHeight = window.innerHeight;
      
      const currentSectionIndex = Math.round(scrollPosition / windowHeight);
      if (sections[currentSectionIndex]) {
        setActiveSection(sections[currentSectionIndex].id);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }
    
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element && containerRef.current) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <div 
      ref={containerRef}
      className="h-[100dvh] w-full overflow-y-auto snap-y snap-mandatory bg-black text-white selection:bg-teal-500 selection:text-white"
    >
      {/* Navigation Dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 hidden md:flex">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="group relative flex items-center justify-end w-8 h-8"
            aria-label={`Scroll to ${section.name}`}
          >
            <span className={`absolute right-10 px-2 py-1 rounded bg-black/80 text-xs font-medium backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap`}>
              {section.name}
            </span>
            <div className={`rounded-full transition-all duration-300 ${activeSection === section.id ? 'w-3 h-3 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80 group-hover:scale-150'}`} />
          </button>
        ))}
      </div>

      {/* Top Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <div className="text-xl font-bold tracking-tighter">M.AE</div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium">
          {sections.slice(1).map((section) => (
            <button 
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="text-white/70 hover:text-white transition-colors"
            >
              {section.name}
            </button>
          ))}
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-md flex flex-col justify-center items-center gap-8 md:hidden">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="text-2xl font-bold tracking-tight text-white hover:text-teal-400 transition-colors"
            >
              {section.name}
            </button>
          ))}
        </div>
      )}

      {/* 1. HERO */}
      <section id="hero" className="snap-start w-full h-[100dvh] relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/__mockup/images/s1-somerset.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 text-center px-6"
        >
          <p className="text-teal-400 text-sm md:text-base font-semibold tracking-widest uppercase mb-4">Marketing Professional</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">Moustafa Al Etreby</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">14+ years experience crafting strategies aligned with business objectives.</p>
        </motion.div>

        <button 
          onClick={() => scrollToSection('about')}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 hover:text-white flex flex-col items-center gap-2 transition-colors animate-bounce"
        >
          <span className="text-xs uppercase tracking-widest">Explore My Work</span>
          <ArrowDown size={20} />
        </button>
      </section>

      {/* 2. ABOUT */}
      <section id="about" className="snap-start w-full h-[100dvh] relative flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/__mockup/images/s2-aurora.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/60" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl mx-auto p-8 md:p-12 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl mx-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">About Me</h2>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light mb-8">
            "I'm a marketing professional with over a decade of experience crafting strategies aligned with business objectives. My expertise spans social media advertising, Google Ads, and developing marketing plans that maximise the potential of each channel."
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold text-teal-400 mb-1">14+</div>
              <div className="text-xs text-white/60 uppercase tracking-wider">Years Exp</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-400 mb-1">7</div>
              <div className="text-xs text-white/60 uppercase tracking-wider">Markets</div>
            </div>
            <div className="col-span-2">
              <div className="text-sm font-medium text-white/90 mb-1">Global Reach</div>
              <div className="text-xs text-white/60 leading-relaxed">Arabian Gulf, North Africa, Malaysia, Turkey, China, USA, UK</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. RESULTS */}
      <section id="results" className="snap-start w-full h-[100dvh] relative flex items-center justify-center" style={{ background: 'radial-gradient(circle at center, #1a1a2e 0%, #000000 100%)' }}>
        {/* CSS Stars Background Simulation */}
        <div className="absolute inset-0 opacity-50 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:50px_50px]" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px] [background-position:10px_10px]" />
        
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-teal-400 text-sm font-semibold tracking-widest uppercase mb-2">Key Impact</h2>
            <div className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-[0_0_30px_rgba(45,212,191,0.3)]">
              +4,409.7%
            </div>
            <p className="text-2xl md:text-3xl font-light mt-4 text-white/90">ROMI achieved at ASRS Ltd</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 border border-white/10 rounded-xl bg-black/40 backdrop-blur-sm"
            >
              <div className="text-4xl font-bold text-teal-400 mb-2">200%</div>
              <div className="text-sm font-medium text-white mb-2">Sales Increase for blu</div>
              <div className="text-xs text-white/50">CPA reduced from $40 to $7</div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 border border-white/10 rounded-xl bg-black/40 backdrop-blur-sm"
            >
              <div className="text-4xl font-bold text-teal-400 mb-2">85%</div>
              <div className="text-sm font-medium text-white mb-2">Real Estate Units Sold</div>
              <div className="text-xs text-white/50">Digitally via targeted campaigns</div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-6 border border-white/10 rounded-xl bg-black/40 backdrop-blur-sm"
            >
              <div className="text-4xl font-bold text-teal-400 mb-2">1st</div>
              <div className="text-sm font-medium text-white mb-2">Egyptian Doc on Netflix</div>
              <div className="text-xs text-white/50">Lift Like a Girl digital campaign</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. WORK */}
      <section id="work" className="snap-start w-full h-[100dvh] relative flex items-center">
        <div className="absolute inset-0 bg-[url('/__mockup/images/s1-somerset.png')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-black/80" />
        
        <div className="relative z-10 w-full pl-6 md:pl-20 py-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-bold mb-12 text-white"
          >
            Experience
          </motion.h2>
          
          <div className="flex gap-6 overflow-x-auto pb-10 pr-6 snap-x snap-mandatory hide-scrollbar">
            {[
              { company: "ASRS Ltd (UK)", role: "Marketing Manager", period: "2023–Present", desc: "Built digital ecosystem & CRM from scratch. SEO #1 rankings." },
              { company: "United Nations UNDRR", role: "Arab States Digital Manager", period: "2020", desc: "Digital Strategy for Arab States region." },
              { company: "Lift Like a Girl", role: "Digital Campaign Manager", period: "2020", desc: "Netflix Documentary marketing strategy." },
              { company: "Jobadge.com", role: "Digital Marketing Team Leader", period: "2019–2020", desc: "Led team for B2B and B2C campaigns." },
              { company: "blu (swissblu.com)", role: "Digital Marketing", period: "Previous", desc: "UAE/SA/Qatar/UK/Germany campaigns." },
              { company: "Real Estate", role: "Digital Strategy", period: "Previous", desc: "EMAAR, DAMAC, Palm Hills, Hyde Park." },
              { company: "Macknmall", role: "eCommerce Manager", period: "Previous", desc: "Digital roadmap resolved cash flow crisis." }
            ].map((job, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="snap-center shrink-0 w-[300px] md:w-[400px] bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/5 transition-colors group cursor-pointer"
              >
                <div className="text-teal-400 text-sm font-medium mb-4">{job.period}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{job.company}</h3>
                <div className="text-white/80 font-medium mb-4">{job.role}</div>
                <p className="text-white/50 text-sm leading-relaxed">{job.desc}</p>
                <div className="mt-8 flex items-center text-xs text-white/40 group-hover:text-teal-400 transition-colors uppercase tracking-widest font-semibold">
                  View Details <ChevronRight size={14} className="ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VIDEO */}
      <section id="reel" className="snap-start w-full h-[100dvh] relative flex items-center justify-center bg-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.05)_0%,transparent_70%)]" />
        
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Campaign Highlights</h2>
            <p className="text-white/50">Replace with your actual campaign video links</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(45,212,191,0.1)]"
            >
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                title="Campaign Video 1" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(45,212,191,0.1)]"
            >
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/jNQXAC9IVRw" 
                title="Campaign Video 2" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. SKILLS */}
      <section id="skills" className="snap-start w-full h-[100dvh] relative flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/__mockup/images/s6-oak.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-16"
          >
            Core Competencies
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Social Media Ads", "Google Ads", "SEO", "LinkedIn B2B", 
              "CRM & Digital Ecosystems", "Lead Generation", "B2B Strategy", "B2C Strategy"
            ].map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="px-6 py-3 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-100 font-medium hover:bg-teal-500/20 hover:border-teal-400 hover:text-white transition-all cursor-default shadow-[0_0_15px_rgba(45,212,191,0.1)] hover:shadow-[0_0_20px_rgba(45,212,191,0.3)]"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT */}
      <section id="contact" className="snap-start w-full h-[100dvh] relative flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/__mockup/images/s2-aurora.png')] bg-cover bg-center opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        
        <div className="relative z-10 w-full max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-teal-500/20 border border-teal-500 flex items-center justify-center mb-8 text-teal-400 shadow-[0_0_30px_rgba(45,212,191,0.2)]">
              <span className="text-3xl font-bold">M</span>
            </div>
            
            <h2 className="text-5xl font-bold text-white mb-6">Let's Connect</h2>
            <p className="text-xl text-white/60 font-light mb-12">Open to discussing new opportunities and marketing strategies.</p>
            
            <a 
              href="https://www.linkedin.com/in/moustafaaletreby/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-teal-400 hover:text-white transition-all duration-300"
            >
              Connect on LinkedIn
              <ExternalLink size={20} />
            </a>
            
            <div className="mt-20 text-sm text-white/30 uppercase tracking-widest">
              © {new Date().getFullYear()} Moustafa Al Etreby
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Scroll CSS Hide for tailwind */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}