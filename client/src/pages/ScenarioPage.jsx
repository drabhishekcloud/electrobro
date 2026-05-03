import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiCheck, FiInfo, FiRefreshCw, FiZap } from 'react-icons/fi';

const CANDIDATES = [
  { id: 1, name: 'Candidate A', symbol: '🦁', color: 'bg-orange-500' },
  { id: 2, name: 'Candidate B', symbol: '🐘', color: 'bg-blue-500' },
  { id: 3, name: 'Candidate C', symbol: '🌾', color: 'bg-emerald-500' },
  { id: 4, name: 'NOTA', symbol: '🚫', color: 'bg-slate-400' },
];

export default function ScenarioPage() {
  const [step, setStep] = useState('idle'); // idle, voting, printing, success
  const [selected, setSelected] = useState(null);
  const [beep, setBeep] = useState(false);

  const handleVote = (candidate) => {
    if (step !== 'idle') return;
    setSelected(candidate);
    setStep('voting');
    setTimeout(() => {
      setStep('printing');
      setTimeout(() => {
        setBeep(true);
        setStep('success');
        setTimeout(() => setBeep(false), 2000);
      }, 3000);
    }, 1000);
  };

  const reset = () => {
    setStep('idle');
    setSelected(null);
    setBeep(false);
  };

  return (
    <div className="space-y-10 pb-20 font-sans">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-2">EVM Simulator</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs italic">// Digital Democracy Training Module</p>
        </div>
        <button onClick={reset} className="px-6 py-3 rounded-2xl bg-white border border-orange-100 text-xs font-black uppercase tracking-widest hover:bg-orange-50 transition-all flex items-center gap-2">
          <FiRefreshCw /> Reset Machine
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: EVM Machine */}
        <div className="lg:col-span-7 bg-slate-100 p-8 rounded-[3rem] border-4 border-slate-200 shadow-2xl relative">
           {/* Control Unit Light */}
           <div className="absolute top-8 right-8 flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full ${step === 'idle' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-emerald-900'} transition-all`} />
              <span className="text-[10px] font-black uppercase text-slate-400">Ready</span>
           </div>

           <div className="bg-white rounded-[2rem] p-8 space-y-4">
              {CANDIDATES.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group transition-all">
                  <div className="flex items-center gap-6">
                    <span className="text-2xl">{c.symbol}</span>
                    <div>
                      <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{c.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold">Serial No: 00{c.id}</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleVote(c)}
                    disabled={step !== 'idle'}
                    className={`w-14 h-14 rounded-full border-4 border-slate-200 flex items-center justify-center transition-all ${
                      step === 'idle' ? 'hover:bg-primary hover:border-primary/20 shadow-lg active:scale-90' : 'opacity-50'
                    } ${selected?.id === c.id ? 'bg-primary border-primary shadow-[0_0_20px_rgba(249,115,22,0.5)]' : 'bg-slate-200'}`}>
                    <div className="w-4 h-4 rounded-full bg-white/20" />
                  </button>
                </div>
              ))}
           </div>
           
           <div className="mt-8 text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Bharat Electronics Limited // ECI-2024 Model</p>
           </div>
        </div>

        {/* Right: VVPAT Unit */}
        <div className="lg:col-span-5 space-y-8">
           <div className="bg-slate-900 p-10 rounded-[3rem] border-4 border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <h3 className="text-white text-xs font-black uppercase tracking-widest mb-10 italic text-center">VVPAT Viewing Window</h3>
              
              <div className="aspect-[4/5] bg-zinc-800 rounded-2xl border-8 border-zinc-950 flex items-center justify-center relative group">
                 {/* Glass Reflection */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/5 pointer-events-none" />
                 
                 <AnimatePresence mode="wait">
                    {step === 'printing' && (
                      <motion.div 
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="w-48 bg-white p-6 shadow-2xl border border-slate-200 text-center"
                      >
                         <p className="text-[8px] font-black text-slate-400 uppercase mb-4 tracking-tighter">Election Commission of India</p>
                         <div className="text-4xl mb-4">{selected?.symbol}</div>
                         <p className="text-sm font-black text-slate-900 uppercase mb-1">{selected?.name}</p>
                         <p className="text-[10px] font-bold text-slate-400 mb-6">Serial: 00{selected?.id}</p>
                         <div className="w-full h-px border-t border-dashed border-slate-200 mb-2" />
                         <p className="text-[8px] font-black text-primary uppercase">Slip Printed for 7s</p>
                      </motion.div>
                    )}

                    {step === 'idle' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-zinc-600 text-center px-10">
                         <FiInfo className="mx-auto mb-4 text-3xl opacity-20" />
                         <p className="text-[10px] font-black uppercase tracking-widest leading-loose">Waiting for candidate selection on the Ballot Unit...</p>
                      </motion.div>
                    )}

                    {step === 'success' && (
                      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-emerald-500 text-center">
                         <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
                            <FiCheck className="text-4xl" />
                         </div>
                         <p className="text-lg font-black uppercase tracking-tighter mb-2">Vote Confirmed</p>
                         <p className="text-[10px] font-bold text-emerald-900/50 uppercase tracking-widest italic">Beep Sound Emitted</p>
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>
           </div>

           {/* Tutorial Info */}
           <div className="bg-white p-8 rounded-[2rem] border border-orange-100 shadow-sm">
              <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
                 <FiZap /> How it Works
              </h4>
              <ul className="space-y-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                 <li className="flex gap-3"><span className="text-primary">1.</span> Select your candidate on the Ballot Unit.</li>
                 <li className="flex gap-3"><span className="text-primary">2.</span> A paper slip (VVPAT) will appear in the window.</li>
                 <li className="flex gap-3"><span className="text-primary">3.</span> Verify your selection on the slip for 7 seconds.</li>
                 <li className="flex gap-3"><span className="text-primary">4.</span> A long beep confirms your vote has been recorded.</li>
              </ul>
           </div>
        </div>
      </div>

      {beep && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed bottom-10 right-10 bg-primary text-white px-10 py-6 rounded-2xl font-black uppercase tracking-[0.4em] shadow-2xl z-50 flex items-center gap-4">
          <div className="w-4 h-4 bg-white rounded-full animate-ping" />
          BEEEEEEEEEEP
        </motion.div>
      )}
    </div>
  );
}
