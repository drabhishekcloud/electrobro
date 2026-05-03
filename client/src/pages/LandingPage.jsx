import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiArrowRight, FiCheck, FiShield, FiMapPin, 
  FiCpu, FiGlobe, FiLayers, FiHelpCircle, FiChevronDown,
  FiCalendar, FiPlayCircle, FiZap, FiTarget, FiInfo, FiAward,
  FiActivity, FiFlag, FiUsers, FiLock, FiBookOpen, FiClock, FiStar,
  FiEye, FiTrendingUp, FiCheckCircle, FiMessageSquare, FiList
} from 'react-icons/fi';
import { useState, useEffect } from 'react';

const FAQ_ITEMS = [
  { q: "How do I check if my name is in the voter list?", a: "You can check your name in the electoral roll by visiting the official ECI Voter Portal or using the 'Verify' section in our dashboard." },
  { q: "What is the age requirement to vote?", a: "Any Indian citizen who has attained the age of 18 years on the qualifying date is eligible to be registered as a voter." },
  { q: "Can I vote without a physical Voter ID card?", a: "Yes, you can vote using other approved documents like Aadhaar, PAN card, or Driving License, provided your name is in the official electoral roll." },
  { q: "What is VVPAT?", a: "VVPAT (Voter Verifiable Paper Audit Trail) is a machine attached to the EVM that prints a paper slip for 7 seconds to confirm your vote." },
];

const CAPABILITIES = [
  "📝 Voter Registration", "🪪 Voter ID / EPIC Card", "📍 Booth Location", 
  "🗳️ EVM & VVPAT", "📋 Election Rules", "🏠 Absentee Voting", 
  "👴 Senior Citizen Voting", "♿ PwD Voter Rights", "🚫 Filing Complaints", 
  "📞 ECI Helpline", "🏛️ Parliament Info", "🧠 Quiz & Learn"
];

const REVIEWS = [
  {
    text: "First time voter and I had no idea where to start. Electro Bhai made everything so clear — from getting my voter ID to finding my booth!",
    author: "Priya S.",
    location: "Mumbai, MH",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya"
  },
  {
    text: "The AI chatbot answered all my questions about EVM and VVPAT in Hindi. Really helpful for my parents who are not tech-savvy.",
    author: "Rahul K.",
    location: "Lucknow, UP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul"
  },
  {
    text: "Love the checklist feature — it tracks your readiness percentage. I went from 30% to 100% in just two days!",
    author: "Ananya M.",
    location: "Bangalore, KA",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya"
  }
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const intervals = [
      setInterval(() => setCounts(prev => [Math.min(prev[0] + 12, 968), prev[1], prev[2], prev[3]]), 15),
      setInterval(() => setCounts(prev => [prev[0], Math.min(prev[1] + 0.15, 10.5), prev[2], prev[3]]), 40),
      setInterval(() => setCounts(prev => [prev[0], prev[1], Math.min(prev[2] + 8, 543), prev[3]]), 10),
      setInterval(() => setCounts(prev => [prev[0], prev[1], prev[2], Math.min(prev[3] + 1, 36)]), 40),
    ];
    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#1E293B] selection:bg-primary/20 font-sans scroll-smooth">
      
      {/* ====== PREMIUM NAVBAR ====== */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center shadow-lg shadow-primary/30 text-white font-black text-2xl">
              🗳️
            </div>
            <div className="leading-none">
              <span className="text-xl font-black tracking-tighter text-slate-900 block uppercase italic">Electro Bhai</span>
              <p className="text-[9px] font-black text-primary uppercase tracking-[0.4em] mt-1">Mention by Dr. Abhishek</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-10 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em]">
            <a href="#how-it-works" className="hover:text-primary transition-all">How It Works</a>
            <a href="#capabilities" className="hover:text-primary transition-all">Capabilities</a>
            <a href="#voters" className="hover:text-primary transition-all">Voter Stories</a>
            <Link to="/auth" className="px-8 py-4 rounded-full bg-slate-900 text-white hover:bg-primary transition-all shadow-2xl shadow-slate-200">
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* ====== MASTER HERO ====== */}
      <section className="relative pt-48 pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white border border-orange-100 text-primary text-[11px] font-black uppercase tracking-[0.2em] mb-10 shadow-xl shadow-orange-50">
              <FiAward className="animate-bounce" /> 2026 Digital Democracy Finalist // Mention by Dr. Abhishek
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-7xl lg:text-[6.5rem] font-black mb-10 leading-[0.9] tracking-tighter text-slate-900">
              Your <br />
              Voter <br />
              <span className="text-primary italic underline decoration-orange-200 underline-offset-12">Bhai.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-2xl text-slate-500 mb-14 leading-relaxed max-w-xl font-medium">
              Electro Bhai translates complex election protocols into a simple, personalized roadmap for every Indian citizen.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-8 items-center">
              <Link to="/auth" className="px-14 py-8 rounded-[2.5rem] bg-primary text-white font-black text-2xl hover:shadow-[0_25px_60px_rgba(249,115,22,0.4)] transition-all flex items-center gap-4 group">
                Enter Dashboard <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="relative hidden lg:block">
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-[120px] -z-10" />
            <div className="bg-white p-14 rounded-[4rem] shadow-3xl border border-orange-100 relative overflow-hidden">
               <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl shadow-lg">🤖</div>
                     <div>
                        <p className="text-[10px] font-black uppercase text-slate-400">Gemini Intelligence</p>
                        <p className="text-sm font-black text-slate-900 italic">v1.5 Flash Active</p>
                     </div>
                  </div>
                  <div className="px-4 py-2 rounded-full bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase border border-emerald-100">
                     Operational
                  </div>
               </div>
               <div className="space-y-6">
                  <div className="p-6 rounded-3xl bg-orange-50/50 border border-orange-100 italic font-bold text-slate-700">
                     "How do I find my booth in Lucknow?"
                  </div>
                  <div className="p-6 rounded-3xl bg-slate-900 text-white text-sm leading-relaxed font-medium shadow-2xl">
                     I'll find your exact polling station using your Pincode. I can also generate your document checklist for voting day!
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== HOW IT WORKS ====== */}
      <section id="how-it-works" className="px-6 py-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
             <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-primary text-[11px] font-black uppercase tracking-[0.5em] mb-6 block">// The Process</motion.span>
             <h2 className="text-4xl lg:text-7xl font-black text-slate-900 mb-8 uppercase tracking-tighter italic underline decoration-primary/20 decoration-8 underline-offset-8">How It Works</h2>
             <p className="text-slate-500 font-bold uppercase tracking-widest text-sm max-w-2xl mx-auto">Four simple steps to become a confident voter</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
             {[
               { t: 'Create Your Profile', d: 'Sign up and tell us your age, state, and voter status. We personalize everything for you.', icon: <FiUsers /> },
               { t: 'Get Your Roadmap', d: 'AI generates a step-by-step election checklist tailored to your situation.', icon: <FiList /> },
               { t: 'Ask Anything', d: 'Chat with our AI assistant about voter ID, EVM, booth location — in English or Hindi.', icon: <FiMessageSquare /> },
               { t: 'Vote with Confidence', d: 'Walk into your booth fully prepared. Know the rules, carry the right documents.', icon: <FiCheckCircle /> },
             ].map((step, i) => (
               <motion.div 
                 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                 key={i} className="p-12 rounded-[3.5rem] bg-[#FFFBF5] border border-orange-50 group hover:border-primary/30 transition-all hover:bg-white hover:shadow-2xl hover:shadow-orange-100">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-orange-100 flex items-center justify-center text-primary text-3xl mb-8 shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tighter italic">{step.t}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{step.d}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* ====== PLATFORM CAPABILITIES ====== */}
      <section id="capabilities" className="px-6 py-32 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-7xl mx-auto relative z-10">
           <div className="text-center mb-24">
              <h2 className="text-4xl lg:text-7xl font-black text-white mb-6 uppercase tracking-tighter italic">Platform <span className="text-primary">Capabilities</span></h2>
              <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-sm italic">Ask the AI Anything About</p>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {CAPABILITIES.map((cap, i) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                  key={i} className="px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-primary transition-colors cursor-default">
                   {cap}
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* ====== USER STORIES ====== */}
      <section id="voters" className="px-6 py-40 bg-white">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-28">
              <span className="text-primary text-[11px] font-black uppercase tracking-[0.5em] mb-6 block">// Testimonials</span>
              <h2 className="text-5xl lg:text-8xl font-black text-slate-900 mb-8 uppercase tracking-tighter italic">What Voters Say</h2>
           </div>

           <div className="grid md:grid-cols-3 gap-12">
              {REVIEWS.map((r, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  key={i} className="p-12 rounded-[4rem] bg-[#FFFBF5] border border-orange-100 flex flex-col justify-between h-full hover:shadow-3xl transition-all">
                   <p className="text-xl font-medium leading-relaxed italic text-slate-600 mb-10">"{r.text}"</p>
                   <div className="flex items-center gap-5">
                      <img src={r.image} className="w-16 h-16 rounded-full border-2 border-primary/20 bg-white" alt={r.author} />
                      <div>
                         <h4 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">{r.author}</h4>
                         <p className="text-[10px] font-black text-primary uppercase tracking-widest">{r.location}</p>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* ====== FINAL CTA ====== */}
      <section className="px-6 pb-48 pt-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-primary p-16 lg:p-32 rounded-[5rem] text-white relative overflow-hidden shadow-4xl group">
            <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <h2 className="text-5xl lg:text-[9rem] font-black mb-12 relative z-10 leading-[0.85] uppercase italic tracking-tighter">Vote. <br />Decide. <br />Lead.</h2>
            <Link to="/auth" className="inline-block px-16 py-8 rounded-full bg-white text-primary font-black text-2xl hover:scale-105 transition-all relative z-10 shadow-3xl">
              Initialize Dashboard
            </Link>
          </motion.div>
        </div>
      </section>
      
      {/* ====== MASTER FOOTER ====== */}
      <footer className="py-24 bg-slate-900 text-white px-6">
         <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-20 mb-20">
            <div className="col-span-2">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20">🗳️</div>
                 <span className="text-2xl font-black tracking-tighter uppercase italic">Electro Bhai</span>
               </div>
               <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.2em] leading-loose max-w-sm italic">
                 The first Gemini-powered companion designed for the Indian democratic ecosystem. Mention by Dr. Abhishek.
               </p>
            </div>
            <div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8 underline underline-offset-8 decoration-primary">Navigation</h4>
               <ul className="space-y-4 text-xs font-black text-slate-500 uppercase tracking-widest">
                  <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                  <li><a href="#capabilities" className="hover:text-white transition-colors">Capabilities</a></li>
                  <li><a href="#voters" className="hover:text-white transition-colors">Voter Stories</a></li>
               </ul>
            </div>
            <div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8 underline underline-offset-8 decoration-primary">Resources</h4>
               <ul className="space-y-4 text-xs font-black text-slate-500 uppercase tracking-widest">
                  <li>Voter Portal</li>
                  <li>Voter Helpline 1950</li>
                  <li>ECI v1.3.2</li>
               </ul>
            </div>
         </div>
         <div className="pt-16 border-t border-white/5 text-center">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.5em] italic">© 2026 Electro Bhai // Digital Democracy Initiative // Mention by Dr. Abhishek</p>
         </div>
      </footer>
    </div>
  );
}
