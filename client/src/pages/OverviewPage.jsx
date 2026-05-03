import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import SmartChecklist from '../components/SmartChecklist';
import VotingJourney from '../components/VotingJourney';
import { 
  FiArrowRight, FiActivity, FiCheckCircle, FiClock, 
  FiShield, FiMapPin, FiUser, FiInfo, FiAward
} from 'react-icons/fi';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function OverviewPage() {
  const { user } = useUser();
  const [checklistProgress, setChecklistProgress] = useState({ completed: 0, total: 0 });

  const handleChecklistUpdate = (completed, total) => {
    setChecklistProgress({ completed, total });
  };

  const score = useMemo(() => {
    if (checklistProgress.total === 0) return 0;
    return Math.round((checklistProgress.completed / checklistProgress.total) * 100);
  }, [checklistProgress]);

  const readinessBreakdown = [
    { label: 'Identity', val: 100, icon: <FiUser />, color: 'bg-emerald-500' },
    { label: 'Registration', val: score > 30 ? 100 : 30, icon: <FiCheckCircle />, color: 'bg-orange-500' },
    { label: 'Booth Knowledge', val: score > 60 ? 100 : 0, icon: <FiMapPin />, color: 'bg-blue-500' },
    { label: 'Final Protocol', val: score === 100 ? 100 : 0, icon: <FiShield />, color: 'bg-slate-400' },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10 pb-20 font-sans">
      
      {/* Premium Welcome Banner */}
      <motion.div variants={item} className="p-12 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden shadow-3xl shadow-slate-200">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] -ml-32 -mb-32" />
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="text-center lg:text-left">
            <motion.div 
              initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary text-[10px] font-black uppercase tracking-widest mb-6">
              <FiAward /> Protocol Level: Alpha
            </motion.div>
            <h1 className="text-5xl font-black mb-4 tracking-tighter leading-none">Jai Hind, <span className="text-primary italic">{user?.name}</span>! 🇮🇳</h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Registry ID: {user?._id?.slice(-8).toUpperCase()} // NODE: {user?.state}</p>
          </div>
          
          <div className="flex items-center gap-8 bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Voter Readiness</p>
              <div className="flex items-baseline gap-1">
                <span className="text-6xl font-black text-primary italic leading-none">{score}</span>
                <span className="text-xl font-black text-slate-600">%</span>
              </div>
            </div>
            <div className="w-2 h-20 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ height: 0 }} animate={{ height: `${score}%` }}
                className="w-full bg-primary shadow-[0_0_20px_rgba(249,115,22,0.5)]" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Grid: Journey & Readiness Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Journey & Breakdown */}
        <motion.div variants={item} className="lg:col-span-8 space-y-10">
          
          {/* Borrowed Feature: Readiness Breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {readinessBreakdown.map((b, i) => (
               <div key={i} className="bg-white p-6 rounded-3xl border border-orange-50 shadow-sm hover:shadow-md transition-all group">
                  <div className={`w-10 h-10 rounded-xl ${b.color} text-white flex items-center justify-center text-lg mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    {b.icon}
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{b.label}</p>
                  <p className="text-lg font-black text-slate-900">{b.val}%</p>
               </div>
             ))}
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-orange-50 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 text-primary/5 text-8xl font-black">01</div>
             <div className="flex items-center justify-between mb-12 relative z-10">
               <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter flex items-center gap-3">
                 <FiShield className="text-primary" /> Active Protocol
               </h3>
               <span className="px-4 py-1.5 rounded-full bg-orange-50 text-primary text-[10px] font-black uppercase tracking-widest border border-orange-100">Verified Journey</span>
             </div>
             <VotingJourney />
          </div>
          
          <div className="bg-white p-10 rounded-[3rem] border border-orange-50 shadow-sm relative">
             <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-10">Personalized Roadmap</h3>
             <SmartChecklist onProgressChange={handleChecklistUpdate} />
          </div>
        </motion.div>

        {/* Right: Modules & Insights */}
        <motion.div variants={item} className="lg:col-span-4 space-y-10">
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-4 mb-6 italic">// Core Systems</h3>
            <div className="grid grid-cols-1 gap-4">
              {[
                { to: '/dashboard/chat', icon: <FiActivity />, label: 'AI Oracle', desc: 'Real-time Intelligence', color: 'bg-orange-500' },
                { to: '/dashboard/timeline', icon: <FiClock />, label: 'Timeline', desc: 'Critical Event Sync', color: 'bg-emerald-500' },
                { to: '/dashboard/booth', icon: <FiMapPin />, label: 'Booth Node', desc: 'Localization Engine', color: 'bg-blue-500' },
              ].map(({ to, icon, label, desc, color }) => (
                <Link key={to} to={to}>
                  <motion.div whileHover={{ y: -5, x: 5 }} className="p-8 bg-white border border-orange-50 rounded-[2.5rem] flex items-center gap-6 group hover:border-primary/20 hover:shadow-2xl transition-all">
                    <div className={`w-14 h-14 rounded-2xl ${color} text-white flex items-center justify-center text-2xl shadow-xl shadow-${color.split('-')[1]}-200`}>
                      {icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-slate-900 uppercase tracking-tighter group-hover:text-primary transition-colors">{label}</h4>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{desc}</p>
                    </div>
                    <FiArrowRight className="ml-auto text-slate-200 group-hover:text-primary group-hover:translate-x-2 transition-all" />
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
          
          {/* Borrowed Feature: Quick Insight Card */}
          <div className="p-10 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/20 transition-all" />
             <div className="relative z-10">
               <div className="flex items-center gap-3 mb-6">
                  <FiInfo className="text-primary" />
                  <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Intelligence Node</h4>
               </div>
               <p className="text-sm font-bold leading-relaxed text-slate-300 italic mb-6">
                 "A voter is the strongest pillar of democracy. Every single vote cast is a brick in the foundation of the nation."
               </p>
               <div className="h-1 w-12 bg-primary rounded-full" />
             </div>
          </div>
        </motion.div>
      </div>

    </motion.div>
  );
}
