import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '../context/UserContext';
import { getBoothGuide } from '../services/api';
import { 
  FiMapPin, FiSearch, FiExternalLink, FiNavigation, FiCpu, 
  FiInfo, FiCheckCircle, FiAlertTriangle, FiArrowRight, FiClock, FiFileText
} from 'react-icons/fi';

export default function BoothAssistant() {
  const { user } = useUser();
  const [pincode, setPincode] = useState(user?.pincode || '');
  const [area, setArea] = useState('');
  const [boothInfo, setBoothInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchGuide = async () => {
    if (!pincode.trim()) return;
    try {
      setLoading(true);
      const { data } = await getBoothGuide(user?._id || 'guest', pincode, area);
      if (data.success) {
        setBoothInfo(data.data);
      } else {
        throw new Error(data.error || 'Failed to sync with Booth Node');
      }
    } catch (err) {
      console.error('Booth Assistant Error:', err);
      setBoothInfo(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-5 sm:p-6 overflow-hidden">
      <h2 className="text-lg font-black text-slate-900 mb-1 flex items-center gap-2 uppercase tracking-tighter italic">
        <FiNavigation size={18} className="text-primary" /> AI Booth Finder
        <span className="ml-auto px-3 py-1 rounded-full bg-slate-900 text-primary text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
          <FiCpu size={10} className="animate-pulse" /> Gemini 1.5 Flash
        </span>
      </h2>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Localization engine via Identity Node</p>

      {/* Search Row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1 group">
          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={14} />
          <input type="text" className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-bold text-sm"
            placeholder="Pincode (e.g. 400001)"
            value={pincode} onChange={e => setPincode(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchGuide()} />
        </div>
        <div className="relative flex-1 group">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={14} />
          <input type="text" className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-bold text-sm"
            placeholder="Area Name (optional)"
            value={area} onChange={e => setArea(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchGuide()} />
        </div>
        <motion.button onClick={fetchGuide} disabled={loading || !pincode.trim()}
          whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}
          className="px-8 py-3 rounded-2xl bg-primary text-white font-black text-sm shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50">
          {loading ? (
            <span className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <><FiSearch size={16} /> Search</>
          )}
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {boothInfo ? (
          <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            
            {/* Map Preview */}
            <div className="rounded-[2rem] overflow-hidden border border-slate-100 relative shadow-inner bg-slate-50">
              <iframe
                title="Booth Location Map"
                width="100%" height="250" frameBorder="0" style={{ border: 0, filter: 'grayscale(0.2)' }}
                src={`https://maps.google.com/maps?q=${encodeURIComponent('polling booth in ' + pincode + ' ' + area)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                allowFullScreen
              ></iframe>
              <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest text-primary flex items-center gap-2 border border-white/10">
                <FiMapPin size={10} /> {pincode} // Local Node Active
              </div>
            </div>

            {/* AI Generated Intelligence */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* How to Find */}
              <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-6 text-slate-50 text-6xl font-black group-hover:text-primary/5 transition-colors">01</div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <FiInfo className="text-primary" /> Location Steps
                </h3>
                <div className="space-y-4">
                  {boothInfo.howToFind.steps.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-6 h-6 rounded-lg bg-orange-50 text-primary flex items-center justify-center text-[10px] font-black flex-shrink-0">{i+1}</div>
                      <p className="text-xs font-bold text-slate-600 leading-relaxed">{step}</p>
                    </div>
                  ))}
                  <a href={boothInfo.howToFind.officialLink} target="_blank" rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest hover:underline">
                    Electoral Search Portal <FiExternalLink size={10} />
                  </a>
                </div>
              </div>

              {/* Voting Process */}
              <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-6 text-slate-50 text-6xl font-black group-hover:text-emerald-500/5 transition-colors">02</div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <FiCheckCircle className="text-emerald-500" /> Booth Protocol
                </h3>
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                  {boothInfo.boothProcess.map((step, i) => (
                    <div key={i} className="flex gap-4 items-start pb-3 border-b border-slate-50 last:border-0">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                      <p className="text-[11px] font-bold text-slate-500">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What to Carry */}
              <div className="p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-xl shadow-slate-200 md:col-span-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <FiFileText /> Documents Required
                    </h3>
                    <ul className="space-y-2">
                      {boothInfo.whatToCarry.map((item, i) => (
                        <li key={i} className="text-xs font-bold text-slate-400 flex gap-2">
                          <span className="text-primary">✓</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <FiCheckCircle /> Dos
                    </h3>
                    <ul className="space-y-2">
                      {boothInfo.dos.map((item, i) => (
                        <li key={i} className="text-[10px] font-bold text-slate-400">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-red-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <FiAlertTriangle /> Don'ts
                    </h3>
                    <ul className="space-y-2">
                      {boothInfo.donts.map((item, i) => (
                        <li key={i} className="text-[10px] font-bold text-slate-400">
                          ✕ {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-6 items-center justify-between">
                   <div className="flex items-center gap-3">
                      <FiClock className="text-primary" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Booth Timing: {boothInfo.timing}</span>
                   </div>
                   <div className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-600 italic">Next Action: {boothInfo.nextAction}</div>
                </div>
              </div>

            </div>
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-6">
               <FiMapPin size={32} className="text-slate-200" />
            </div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic mb-2">Initialize Search</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest max-w-[280px] mx-auto leading-relaxed">
              Enter your residential pincode to generate a personalized voting roadmap and booth protocol.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
