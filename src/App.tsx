import { useState, useEffect } from "react";
import { motion } from "motion/react";
import profileImage from "../assets/KK image.jpeg";
import { 
  Cpu, 
  Layers, 
  GraduationCap, 
  TrendingUp, 
  Code, 
  Briefcase, 
  CheckCircle, 
  Globe, 
  MapPin, 
  Mail, 
  ExternalLink, 
  ArrowUpRight, 
  BookOpen, 
  Award, 
  Calendar, 
  Clock, 
  MessageSquare,
  ChevronRight,
  Phone,
  Sparkles
} from "lucide-react";
import BookingForm from "./components/BookingForm";
import { 
  coreInfo, 
  shortIntro, 
  experiences, 
  expertise, 
  howIHelp, 
  engagementModels, 
  whyWorkWithMe, 
  testimonials, 
  contactMeta 
} from "./data";

export default function App() {
  const [activeAudience, setActiveAudience] = useState<"academics" | "startups" | "businesses">("academics");
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  // Determine availability status dynamically (IST Coimbatore)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Coimbatore is UTC+5:30
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const istTime = new Date(utc + (3600000 * 5.5));
      
      const hours = istTime.getHours();
      const minutes = istTime.getMinutes();
      const day = istTime.getDay(); // 0 is Sunday, 6 is Saturday
      const isWeekend = day === 0 || day === 6;

      const formattedTime = istTime.toLocaleTimeString("en-US", { 
        hour: "2-digit", 
        minute: "2-digit", 
        hour12: true 
      });

      setCurrentTime(formattedTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Soft scroll function
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(contactMeta.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#a855f7] selection:text-slate-900 relative font-sans overflow-x-hidden">
      
      {/* Structural Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none z-0" />
      
      {/* Top Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Primary Sticky Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 border-b border-slate-200 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* LyKSpire Aligned Minimal Brand */}
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold tracking-[0.25em] text-slate-900 text-base">
                LYKSPIRE
              </span>
              <span className="text-[10px] bg-purple-500/10 border border-purple-500/20 text-[#a855f7] px-2 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold">
                Advisory
              </span>
            </div>
          </div>

          {/* Nav Elements */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wider text-slate-600">
            <button onClick={() => scrollToSection("about-intro")} className="hover:text-slate-900 transition-colors cursor-pointer">OVERVIEW</button>
            <button onClick={() => scrollToSection("expertise-grid")} className="hover:text-slate-900 transition-colors cursor-pointer">EXPERTISE</button>
            <button onClick={() => scrollToSection("how-i-help")} className="hover:text-slate-900 transition-colors cursor-pointer">HOW I HELP</button>
            <button onClick={() => scrollToSection("engagement")} className="hover:text-slate-900 transition-colors cursor-pointer">MODELS</button>
            <button onClick={() => scrollToSection("booking-portal")} className="hover:text-slate-900 transition-colors cursor-pointer">BOOK ADVISORY</button>
          </nav>

          {/* Compact Contact trigger */}
          <div className="flex items-center gap-4">
            <span className="hidden lg:flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/15 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {new Date().getDay() === 0 || new Date().getDay() === 6 ? "Weekend Booking Active" : "Weekday Queue Active"}
            </span>
            <button
              onClick={() => scrollToSection("booking-portal")}
              className="text-xs bg-white text-black hover:bg-purple-400 hover:text-black font-bold px-4 py-2 rounded-xl transition-all duration-300 cursor-pointer shadow-lg"
            >
              Let's Connect
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20 space-y-24 md:space-y-36">

        {/* 1. Hero Section */}
        <section id="hero" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-8 md:space-y-10">
              
              {/* Aligned Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] text-slate-600">
                <Sparkles size={11} className="text-[#a855f7]" />
                <span className="tracking-wide">Enterprise Consulting • System Integration • AI Enablement</span>
              </div>

              <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 font-display leading-[1.1]">
                  {coreInfo.name}
                </h1>
                <h2 className="text-lg md:text-2xl font-semibold text-purple-800 font-display">
                  {coreInfo.role}
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {coreInfo.tagline}
                </p>
              </div>

              {/* Focus highlights banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/10 via-transparent to-transparent border-l-2 border-purple-500/40 text-xs md:text-sm font-mono text-slate-700">
                {coreInfo.focusHighlights}
              </div>

              {/* Quick CTA Actions */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => scrollToSection("booking-portal")}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-[#c084fc] hover:to-purple-600 text-slate-900 font-bold text-xs py-3.5 px-6 rounded-xl transition-all duration-300 cursor-pointer shadow-xl shadow-purple-500/10"
                >
                  Book Strategic Session
                  <ArrowUpRight size={14} />
                </button>
                <button
                  onClick={() => scrollToSection("about-intro")}
                  className="flex items-center gap-2 border border-slate-300 hover:border-white/30 text-xs font-semibold py-3.5 px-6 rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Read Biography
                  <ChevronRight size={14} />
                </button>
              </div>

            </div>

            {/* Right Photo Column - Sophisticated Framed Portrait */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
              
              {/* Premium Glow Background */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 rounded-full blur-2xl opacity-60 z-0 pointer-events-none" />

              <div className="relative z-10 p-[1px] bg-gradient-to-tr from-black/10 via-white/5 to-transparent rounded-2xl overflow-hidden shadow-2xl max-w-[340px] w-full">
                
                {/* Clean Frame borders */}
                <div className="bg-slate-50 p-2 rounded-2xl">
                  
                  {/* Photo container */}
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-slate-50">
                    
                    {/* Live indicator tag */}
                    <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-white/80 text-slate-900 backdrop-blur-md border border-slate-300 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase text-slate-900">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute"></span>
                      Coimbatore
                    </div>

                    <img 
                      src={profileImage}
                      alt="Karunakaran Vijayaraghavan"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                      onError={(e) => {
                        // Classy SVG fallback with elegant initials if the image is not found/not yet copied over
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          const fallback = parent.querySelector('.photo-fallback');
                          if (fallback) fallback.classList.remove('hidden');
                        }
                      }}
                    />

                    {/* Highly Polished Fallback Frame (Displays gracefully before file upload) */}
                    <div className="photo-fallback hidden absolute inset-0 bg-gradient-to-br from-[#0c0c16] via-[#121225] to-[#08080c] flex flex-col items-center justify-center p-6 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-[#a855f7]/30 flex items-center justify-center text-[#a855f7] font-display font-black text-2xl tracking-widest">
                        KV
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 font-display">Karunakaran Vijayaraghavan</p>
                        <p className="text-[10px] text-slate-600 mt-1">Technical Advisor</p>
                      </div>
                      
                      <div className="text-[10px] text-slate-600 font-mono py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl max-w-[250px]">
                        Drop your uploaded portrait in the root directory and name it <span className="text-purple-800 font-bold block mt-0.5 font-mono text-[11.5px]">karunakaran_photo.jpeg</span>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Card footer details */}
                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600 leading-none">
                  <span className="font-mono">ID: KV-1120</span>
                  <span className="flex items-center gap-1">
                    <Globe size={11} className="text-purple-700" />
                    Advisory Hub Active
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* Metric Bar or Quick Summary cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 mt-12 border-t border-slate-200">
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#a855f7] tracking-wider uppercase">Current Ecosystem Focus</p>
              <h4 className="text-sm font-bold text-slate-900 font-display">Banner SaaS / ERP Support</h4>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#a855f7] tracking-wider uppercase">Strategic Experience</p>
              <h4 className="text-sm font-bold text-slate-900 font-display">Ellucian Advisory & RPA Implementation</h4>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#a855f7] tracking-wider uppercase">Primary Office</p>
              <h4 className="text-sm font-bold text-slate-900 font-display">Coimbatore, India (IST Zone)</h4>
            </div>
          </div>
        </section>

        {/* 2. Biography & Short Introduction */}
        <section id="about-intro" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start scroll-mt-24">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono text-[#a855f7] tracking-widest uppercase">Short Introduction</p>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 font-display">
              Aligning technology architecture with measurable outcomes
            </h3>
            <p className="text-[#a855f7] font-mono text-xs italic border-l border-[#a855f7]/30 pl-3 py-1">
              "{shortIntro.quote}"
            </p>
          </div>
          
          <div className="lg:col-span-7 space-y-6 text-xs md:text-sm text-slate-600 leading-relaxed">
            {shortIntro.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            
            {/* Quick Experience Chronology list */}
            <div className="pt-4 space-y-3">
              <h4 className="text-xs font-bold text-slate-900 tracking-widest uppercase font-display mb-1">
                Professional Milestones
              </h4>
              <div className="relative border-l border-slate-200 pl-4 ml-1.5 space-y-5">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="relative group">
                    <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-purple-500 border-2 border-white group-hover:scale-125 transition-transform" />
                    <p className="text-xs font-bold text-slate-900 font-display">
                      {exp.role} 
                      {exp.company && <span className="text-[#a855f7]/80 font-normal"> at {exp.company}</span>} 
                      {exp.duration && <span className="text-slate-600 font-mono text-[10px] font-normal ml-2">({exp.duration})</span>}
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Areas of Expertise (Grid form) */}
        <section id="expertise-grid" className="space-y-10 scroll-mt-24">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#a855f7] tracking-widest uppercase">Capabilities Matrix</p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-display">
                Strategic Technology Domains
              </h3>
              <p className="text-xs text-slate-600 max-w-md">
                Independent, reliable advisory validating MVP planning, technical architecture, and system migrations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {expertise.map((domain, index) => (
              <div 
                key={domain.title}
                className="p-1 rounded-2xl bg-gradient-to-b from-white/[0.03] to-transparent hover:from-purple-500/10 hover:to-transparent border border-slate-200 transition-all duration-300 group"
              >
                <div className="p-6 bg-white/90 rounded-2xl h-full space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-purple-800 font-display">
                      0{index + 1}
                    </span>
                    <Cpu size={16} className="text-gray-600 group-hover:text-[#a855f7] transition-colors" />
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 tracking-tight font-display">
                    {domain.title}
                  </h4>

                  <ul className="space-y-2.5">
                    {domain.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2.5 text-xs text-slate-600 group-hover:text-slate-700 transition-colors">
                        <CheckCircle size={12} className="text-[#a855f7]/60 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. How I Help Section with Interactive Tabs */}
        <section id="how-i-help" className="p-8 md:p-12 rounded-3xl bg-slate-50 border border-slate-200 relative overflow-hidden scroll-mt-24">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-purple-500/[0.02] rounded-full blur-[100px] pointer-events-none" />
          
          <div className="max-w-3xl space-y-4 mb-10">
            <p className="text-xs font-mono text-[#a855f7] tracking-widest uppercase">Engagement Solutions</p>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-display">
              Targeted Guidance for Every Milestone
            </h3>
            <p className="text-xs text-slate-600">
              Select your organization context below to see common technical barriers and advisory roadmaps tailored explicitly to you.
            </p>
          </div>

          {/* Interactive tab navigation triggers */}
          <div className="flex flex-wrap gap-2.5 border-b border-slate-200 pb-4 mb-8">
            <button
              onClick={() => setActiveAudience("academics")}
              className={`px-5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeAudience === "academics"
                  ? "bg-[#a855f7]/15 text-[#c084fc] border border-[#a855f7]/30"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-transparent"
              }`}
            >
              For Universities & Colleges
            </button>
            <button
              onClick={() => setActiveAudience("startups")}
              className={`px-5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeAudience === "startups"
                  ? "bg-[#a855f7]/15 text-[#c084fc] border border-[#a855f7]/30"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-transparent"
              }`}
            >
              For Startups & Founders
            </button>
            <button
              onClick={() => setActiveAudience("businesses")}
              className={`px-5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeAudience === "businesses"
                  ? "bg-[#a855f7]/15 text-[#c084fc] border border-[#a855f7]/30"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-transparent"
              }`}
            >
              For Businesses
            </button>
          </div>

          {/* Render Active Audience Tab Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <h4 className="text-xl font-bold tracking-tight text-slate-900 font-display">
                {howIHelp[activeAudience].title}
              </h4>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                {howIHelp[activeAudience].description}
              </p>

              <div className="pt-4 space-y-3.5">
                <p className="text-xs font-bold font-display text-slate-700 tracking-wider uppercase">
                  {howIHelp[activeAudience].advisoryLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {howIHelp[activeAudience].advisoryItems.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#a855f7] uppercase font-mono">
                {howIHelp[activeAudience].listLabel}
              </p>
              <ul className="space-y-3">
                {howIHelp[activeAudience].listItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
                    <span className="text-[11px] font-bold text-red-400 bg-red-400/10 w-5 h-5 rounded-md flex items-center justify-center shrink-0">
                      ✕
                    </span>
                    <span className="pt-0.5">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <button 
                  onClick={() => scrollToSection("booking-portal")}
                  className="w-full text-center text-xs py-2.5 bg-slate-100 text-slate-900 hover:bg-[#a855f7] hover:text-[#080808] font-bold rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Configure My {howIHelp[activeAudience].title.split("For ")[1]} Plan
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Engagement Models (Consulting options) */}
        <section id="engagement" className="space-y-10 scroll-mt-24">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <p className="text-xs font-mono text-[#a855f7] tracking-widest uppercase">Clear Engagement Formats</p>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-display">
              Structured Engagement Models
            </h3>
            <p className="text-xs text-slate-600">
              No long-term lock-ins or ambiguous contracts. Transparent formats geared toward direct solutions, feedback, and architecture recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {engagementModels.map((model, index) => (
              <div 
                key={model.title}
                className="p-[1px] bg-gradient-to-b from-black/5 to-transparent hover:from-purple-500/20 rounded-2xl transition-all duration-300"
              >
                <div className="bg-white rounded-2xl p-6 md:p-8 h-full flex flex-col justify-between space-y-6">
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-purple-700 font-bold bg-purple-500/5 border border-purple-500/15 px-2.5 py-1 rounded-md">
                        Option 0{index + 1}
                      </span>
                      {model.duration && (
                        <span className="text-xs font-mono text-slate-600 flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md">
                          <Clock size={12} />
                          {model.duration}
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 font-display tracking-tight">
                      {model.title}
                    </h4>

                    {model.bestFor && (
                      <p className="text-xs text-[#a855f7]/80 italic">
                        Best for: {model.bestFor}
                      </p>
                    )}

                    <ul className="space-y-2.5 pt-2">
                      {model.includes.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2.5 text-xs text-slate-600">
                          <span className="text-[#a855f7] text-[13px] font-bold mt-0.5 shrink-0">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <button 
                      onClick={() => {
                        const widget = document.getElementById("booking-widget");
                        if (widget) {
                          scrollToSection("booking-portal");
                        }
                      }}
                      className="w-full text-center text-xs font-bold py-2.5 border border-slate-200 hover:border-[#a855f7]/30 text-slate-600 hover:text-slate-900 rounded-xl transition-all duration-300 cursor-pointer"
                    >
                      Inquire About This Format
                    </button>
                  </div>
                  
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Why Organizations Work With Me & Core Philosophy */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          <div className="p-8 md:p-10 rounded-2xl bg-gradient-to-b from-white to-transparent border border-slate-200 flex flex-col justify-between">
            <div className="space-y-6">
              <p className="text-xs font-mono text-[#a855f7] tracking-widest uppercase">Core Values</p>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 font-display">
                Why Organizations Work With Me
              </h3>
              
              <div className="space-y-4 pt-2">
                {whyWorkWithMe.map((prop, idx) => (
                  <div key={idx} className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2 font-display">
                      <span className="w-1 h-3 bg-purple-500 rounded-sm inline-block shrink-0" />
                      {prop.title}
                    </h4>
                    <p className="text-xs text-slate-600 pl-3">
                      {prop.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 text-slate-600 text-xs">
              "Providing vendor-neutral independent advice based purely on what delivers outcomes."
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {/* Working Philosophy Box */}
            <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-50 border border-purple-500/10 space-y-4">
              <h4 className="text-xs font-mono text-[#a855f7] tracking-wider uppercase">Working Philosophy</h4>
              <p className="text-sm md:text-base text-slate-800 font-display italic font-light leading-relaxed">
                "{contactMeta.workingPhilosophy}"
              </p>
              <p className="text-xs font-bold text-slate-900 font-display">
                — Karunakaran Vijayaraghavan
              </p>
            </div>

            {/* Premium Testimonials Grid */}
            <div className="p-6 md:p-8 rounded-2xl bg-white border border-slate-200 space-y-4 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-[0.03] text-slate-900">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.748-9.762 9-10.361l.533 1c-3.181.745-4.882 2.658-5.1 6.54h3.567v10.212h-8zm-11 0v-7.391c0-5.704 3.748-9.762 9-10.361l.533 1c-3.181.745-4.882 2.658-5.1 6.54h3.567v10.211h-8z"/>
                </svg>
              </div>

              <h4 className="text-xs font-mono text-[#a855f7] tracking-wider uppercase">Client Context</h4>

              {/* Slider simulation - high quality */}
              <div className="space-y-4 divide-y divide-white/5">
                {testimonials.map((t, idx) => (
                  <div key={idx} className={`pt-3 first:pt-0 ${idx > 0 && "opacity-60"}`}>
                    <p className="text-xs text-slate-700 leading-relaxed font-light italic">
                      "{t.quote}"
                    </p>
                    <p className="text-[10px] text-slate-600 mt-1 uppercase font-semibold font-mono">
                      — {t.author} • {t.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Active Scheduler & Booking Portal (Two column layout) */}
        <section id="booking-portal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start scroll-mt-24">
          
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#a855f7] tracking-widest uppercase">Let's Connect</p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-display">
                Let’s Build Something Meaningful
              </h3>
            </div>
            
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Whether you’re a university planning modernization, a founder validating a product idea, a business exploring AI opportunities, or a team facing architectural challenges, I’d be happy to help.
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              
              {/* Email Copier */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3">
                  <Mail size={15} className="text-[#a855f7]" />
                  <div>
                    <p className="text-[10px] text-slate-600 font-mono tracking-wider uppercase font-semibold">Direct Email</p>
                    <p className="text-xs text-slate-900 break-all font-mono">{contactMeta.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="bg-black/10 hover:bg-black/20 text-slate-900 text-[10px] font-bold py-1.5 px-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>



              {/* Geographic Office */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <MapPin size={15} className="text-[#a855f7]" />
                <div>
                  <p className="text-[10px] text-slate-600 font-mono tracking-wider uppercase font-semibold">Geographic Hub</p>
                  <p className="text-xs text-slate-900">{contactMeta.location}</p>
                </div>
              </div>

              {/* Zone / Clock Sync widget */}
              <div className="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/10 text-xs">
                <p className="text-[10px] font-mono text-purple-700 tracking-wider uppercase font-semibold flex items-center justify-between">
                  <span>Current Time in India</span>
                  <span className="text-slate-900 font-bold">{currentTime || "08:54 PM"}</span>
                </p>
                <p className="text-[10px] text-slate-600 mt-1 lines-relaxed">
                  Available Weekends (Full Day), Weekdays after 2:00 PM IST / 6:00 PM AEST (2 hours max per day).
                </p>
              </div>

            </div>
          </div>

          {/* Form Widget */}
          <div className="lg:col-span-8">
            <BookingForm />
          </div>

        </section>

      </main>

      {/* Styled Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 py-12 md:py-16 text-xs text-slate-600 tracking-wide relative z-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-display font-medium text-slate-900 tracking-widest text-sm">
                KARUNAKARAN VIJAYARAGHAVAN
              </span>
              <span className="text-[9px] border border-slate-300 text-slate-600 font-mono px-2 py-0.5 rounded-full uppercase">
                ADVISOR
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-600 max-w-sm">
              "{contactMeta.tagline}"
            </p>
          </div>

          <div className="md:text-right space-y-4">
            <p className="text-[11px] text-slate-600">
              © {new Date().getFullYear()} LyKSpire Network. All Rights Reserved. Aligned with LyKSpire design principles.
            </p>
            <div className="flex items-center md:justify-end gap-4 text-[10px] font-mono">
              <a href="#about-intro" className="hover:text-slate-900 transition-colors">OVERVIEW</a>
              <span>•</span>
              <a href="#expertise-grid" className="hover:text-slate-900 transition-colors">EXPERTISE</a>
              <span>•</span>
              <a href="#booking-portal" className="text-purple-700 hover:text-slate-900 transition-colors">LET'S CONNECT</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
