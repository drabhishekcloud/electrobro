import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiCheckCircle, FiAlertCircle, FiChevronRight } from 'react-icons/fi';

const PHASES = [
  { 
    id: 1, 
    name: 'Phase 1: Preparation', 
    status: 'completed',
    events: [
      { date: 'Jan 25', title: 'National Voters Day', desc: 'Focus on voter awareness and registration drives across India.' },
      { date: 'Mar 16', title: 'Election Schedule Announced', desc: 'ECI announced the dates for all 7 phases of the General Election.' }
    ]
  },
  { 
    id: 2, 
    name: 'Phase 2: Nomination', 
    status: 'completed',
    events: [
      { date: 'Mar 20 - Apr 4', title: 'Candidate Nominations', desc: 'Candidates file their papers in respective constituencies.' },
      { date: 'Apr 5', title: 'Scrutiny of Nominations', desc: 'Official verification of all filed candidate papers.' }
    ]
  },
  { 
    id: 3, 
    name: 'Phase 3: Campaign & Polls', 
    status: 'active',
    events: [
      { date: 'Apr 19 - Jun 1', title: 'General Voting Period', desc: 'Voters cast their ballots across 7 staggered phases.', current: true },
      { date: 'Apr 19', title: 'Phase 1 Polling', desc: '102 constituencies across 21 states/UTs went to polls.' }
    ]
  },
  { 
    id: 4, 
    name: 'Phase 4: Results', 
    status: 'upcoming',
    events: [
      { date: 'Jun 4', title: 'Counting of Votes', desc: 'Centralized counting begins at 8:00 AM across all centers.' },
      { date: 'Jun 6', title: 'Election Process Completed', desc: 'Final notification issued and new Lok Sabha formed.' }
    ]
  }
];

export default function TimelinePage() {
  return (
    <div className="space-y-10 pb-20 font-sans">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-2">Election Chrono</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs italic">// Official ECI Schedule Sync</p>
        </div>
        <div className="px-6 py-3 rounded-2xl bg-orange-50 border border-orange-100 text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-3">
           <span className="w-2 h-2 rounded-full bg-primary animate-ping" /> Live Synchronization
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        
        {/* Left: Timeline Tree */}
        <div className="lg:col-span-8 space-y-12 relative">
           {/* Connecting Line */}
           <div className="absolute left-[27px] top-4 bottom-4 w-1 bg-slate-100 rounded-full" />

           {PHASES.map((phase, idx) => (
             <div key={phase.id} className="relative pl-20">
                {/* Node Dot */}
                <div className={`absolute left-0 top-0 w-14 h-14 rounded-2xl flex items-center justify-center text-xl shadow-xl z-10 ${
                   phase.status === 'completed' ? 'bg-emerald-500 text-white' : 
                   phase.status === 'active' ? 'bg-primary text-white shadow-primary/30' : 
                   'bg-white border-2 border-slate-100 text-slate-300'
                }`}>
                   {phase.status === 'completed' ? <FiCheckCircle /> : 
                    phase.status === 'active' ? <FiClock className="animate-spin-slow" /> : 
                    <FiCalendar />}
                </div>

                <div className="mb-6">
                   <h3 className={`text-2xl font-black uppercase tracking-tighter mb-6 ${phase.status === 'active' ? 'text-primary' : 'text-slate-900'}`}>
                      {phase.name}
                   </h3>
                   <div className="grid grid-cols-1 gap-4">
                      {phase.events.map((ev, i) => (
                        <div key={i} className={`p-8 rounded-[2rem] border transition-all ${ev.current ? 'bg-white border-primary shadow-2xl shadow-orange-50' : 'bg-white border-slate-50 hover:border-orange-100'}`}>
                           <div className="flex justify-between items-start mb-3">
                              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{ev.date}</span>
                              {ev.current && <span className="px-3 py-1 rounded-full bg-primary text-white text-[8px] font-black uppercase tracking-widest">Ongoing</span>}
                           </div>
                           <h4 className="text-lg font-black text-slate-900 uppercase mb-2">{ev.title}</h4>
                           <p className="text-sm font-medium text-slate-500 leading-relaxed">{ev.desc}</p>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Right: Insights */}
        <div className="lg:col-span-4 space-y-8">
           <div className="p-10 rounded-[3rem] bg-slate-900 text-white shadow-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-primary/10 text-7xl font-black italic">!</div>
              <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                 <FiAlertCircle /> Important Note
              </h4>
              <p className="text-sm font-bold text-slate-400 leading-relaxed mb-6">
                 Dates are subject to change by the Election Commission of India. Always verify specific dates for your constituency on the official ECI portal.
              </p>
              <a href="https://eci.gov.in" target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                 <span className="text-[10px] font-black uppercase tracking-widest">Visit Official ECI</span>
                 <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
           </div>

           <div className="bg-white p-10 rounded-[3rem] border border-orange-50 shadow-sm">
              <h4 className="text-xs font-black uppercase tracking-widest mb-8">Phase Legend</h4>
              <div className="space-y-6">
                 {[
                   { label: 'Completed', color: 'bg-emerald-500', desc: 'Events that have passed' },
                   { label: 'Active', color: 'bg-primary', desc: 'Current ongoing window' },
                   { label: 'Upcoming', color: 'bg-slate-200', desc: 'Future scheduled events' },
                 ].map((l, i) => (
                   <div key={i} className="flex gap-4">
                      <div className={`w-3 h-3 rounded-full mt-1 ${l.color}`} />
                      <div>
                         <p className="text-xs font-black uppercase tracking-tighter text-slate-900">{l.label}</p>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{l.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
