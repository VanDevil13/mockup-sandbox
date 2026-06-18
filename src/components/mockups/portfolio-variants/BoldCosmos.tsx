import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Globe, TrendingUp, Award, Zap, Activity, Mail, Star } from "lucide-react";

export function BoldCosmos() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-[#050510] text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
        <motion.div 
          style={{ y, opacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-[#050510]/60 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent z-10" />
          <img 
            src="/__mockup/images/hero-cosmos.png" 
            alt="Deep space nebula" 
            className="w-full h-full object-cover object-center opacity-80"
          />
        </motion.div>
        
        <div className="container relative z-20 px-6 mx-auto text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 backdrop-blur-md mb-8 text-cyan-400 text-sm tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Global Strategist
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-indigo-500 mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              MOUSTAFA<br />AL ETREBY
            </h1>
            <p className="text-xl md:text-2xl text-indigo-200 font-light max-w-3xl mx-auto leading-relaxed mb-12">
              Marketing Professional orchestrating campaigns at a universal scale.
            </p>
            
            <a 
              href="#about"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:-translate-y-1"
            >
              Explore Orbit
              <Activity className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-cyan-400 to-transparent" />
        </div>
      </section>

      {/* About & Stats Section */}
      <section id="about" className="py-32 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">
                Crafting strategies aligned with <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">business objectives</span>.
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                I am a marketing professional with over a decade of experience. My expertise spans social media advertising, Google Ads, and developing marketing plans that maximise the potential of each channel.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                A key strength is identifying opportunities to engage qualified customers, making social media a primary lead source for all accounts I have worked on.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { label: "Experience", value: "14+ YRS", icon: <Star className="w-5 h-5 text-purple-400" /> },
                { label: "ASRS Ltd ROMI", value: "+4.4K%", icon: <TrendingUp className="w-5 h-5 text-cyan-400" /> },
                { label: "blu Sales Inc.", value: "200%", icon: <Activity className="w-5 h-5 text-indigo-400" /> },
                { label: "ArtCity Sold", value: "85%", icon: <Award className="w-5 h-5 text-fuchsia-400" /> }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-500 transition-all">
                    {stat.value}
                  </div>
                  <div className="text-sm tracking-wide text-slate-500 uppercase">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-32 relative border-t border-white/5 bg-[#030308]">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center mb-20 text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Career Trajectory</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto">
            {[
              {
                role: "Marketing Manager",
                company: "ASRS Ltd (UK)",
                date: "2023–Present",
                desc: "+4,409.7% ROMI; built digital ecosystem & CRM from scratch; Google Ads, LinkedIn, SEO to #1 rankings."
              },
              {
                role: "Digital Marketing Manager",
                company: "United Nations (UNDRR) — Arab States",
                date: "June–Sept 2020",
                desc: "Led digital marketing initiatives for the Arab States region."
              },
              {
                role: "Digital Campaign Manager",
                company: "Lift Like a Girl — Netflix Documentary",
                date: "Previous",
                desc: "Managed digital campaigns for the first Egyptian documentary on Netflix."
              },
              {
                role: "Digital Marketing Team Leader",
                company: "Jobadge.com",
                date: "July 2019–May 2020",
                desc: "Led the digital marketing team to achieve growth targets."
              },
              {
                role: "Marketing",
                company: "blu (swissblu.com) — UAE/SA/Qatar/UK/Germany",
                date: "Dec 2017–June 2019",
                desc: "Achieved 200% sales increase and dropped CPA from $40–75 to $7."
              },
              {
                role: "Marketing",
                company: "Real Estate Portfolio — Dubai & Egypt",
                date: "Previous",
                desc: "EMAAR, DAMAC, Palm Hills, Hyde Park."
              },
              {
                role: "Marketing",
                company: "Macknmall — eCommerce",
                date: "Previous",
                desc: "Digital roadmap resolved cash flow crisis."
              }
            ].map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-8 md:pl-0 mb-12 group"
              >
                <div className="md:grid md:grid-cols-5 items-start gap-8">
                  {/* Timeline Line & Dot (Mobile) */}
                  <div className="absolute left-0 top-0 bottom-[-3rem] w-[1px] bg-white/10 md:hidden"></div>
                  <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] md:hidden"></div>

                  {/* Left Col (Date) */}
                  <div className="hidden md:block col-span-1 text-right pt-2 relative">
                    <div className="text-sm font-medium text-cyan-400">{exp.date}</div>
                  </div>

                  {/* Center Col (Line & Dot Desktop) */}
                  <div className="hidden md:flex col-span-1 justify-center relative">
                    <div className="absolute top-0 bottom-[-3rem] w-[1px] bg-white/10 group-last:bg-transparent"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-800 border-2 border-cyan-500 relative z-10 mt-2 shadow-[0_0_15px_rgba(6,182,212,0.5)] group-hover:bg-cyan-400 group-hover:scale-125 transition-all"></div>
                  </div>

                  {/* Right Col (Content) */}
                  <div className="col-span-3 pb-2">
                    <div className="md:hidden text-sm font-medium text-cyan-400 mb-2">{exp.date}</div>
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">{exp.role}</h3>
                    <div className="text-lg text-indigo-400 mb-4">{exp.company}</div>
                    <p className="text-slate-400 leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Markets */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <Globe className="text-purple-400" />
                Global Markets
              </h2>
              <div className="flex flex-wrap gap-3">
                {["Arabian Gulf", "North Africa", "Malaysia", "Turkey", "China", "USA", "UK"].map((market, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300 hover:border-purple-500/50 hover:bg-purple-500/10 transition-colors"
                  >
                    {market}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <Zap className="text-cyan-400" />
                Core Capabilities
              </h2>
              <div className="flex flex-wrap gap-3">
                {[
                  "Social Media Advertising", "Google Ads", "SEO", "LinkedIn B2B", 
                  "CRM & Digital Ecosystems", "Lead Generation", "Marketing Strategy", "B2B & B2C"
                ].map((skill, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-cyan-100 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:border-cyan-400 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-[#020205] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/10 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-black tracking-tighter text-white">M.A.</div>
          <div className="text-slate-500 text-sm">Strategic Marketing Professional</div>
          <div className="flex items-center gap-4">
            <a 
              href="https://www.linkedin.com/in/moustafaaletreby/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-indigo-400 hover:text-cyan-400 transition-colors"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
