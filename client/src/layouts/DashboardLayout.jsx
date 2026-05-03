import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '../context/UserContext';
import { 
  FiLogOut, FiMenu, FiX, FiHome, FiMessageSquare, 
  FiCalendar, FiMapPin, FiGrid, FiHelpCircle, FiSearch, FiBell
} from 'react-icons/fi';

const NAV_ITEMS = [
  { path: '/dashboard', icon: <FiGrid />, label: 'Dashboard', end: true },
  { path: '/dashboard/timeline', icon: <FiCalendar />, label: 'Timeline' },
  { path: '/dashboard/chat', icon: <FiMessageSquare />, label: 'AI Oracle' },
  { path: '/dashboard/booth', icon: <FiMapPin />, label: 'Booth Finder' },
  { path: '/dashboard/parliament', icon: <FiHome />, label: 'Parliament' },
  { path: '/dashboard/scenarios', icon: <FiSearch />, label: 'Scenarios' },
  { path: '/dashboard/quiz', icon: <FiHelpCircle />, label: 'Quiz' },
];

export default function DashboardLayout() {
  const { user, logoutUser } = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/auth');
  };

  return (
    <div className="h-screen flex bg-slate-50 text-slate-900 overflow-hidden font-sans">
      
      {/* ====== DESKTOP SIDEBAR ====== */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200">
        <div className="p-8">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-black shadow-lg shadow-primary/20">EB</div>
              <span className="text-xl font-bold tracking-tight uppercase italic text-slate-900">Electro Bhai</span>
           </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {NAV_ITEMS.map(({ path, icon, label, end }) => (
            <NavLink key={path} to={path} end={end}
              className={({ isActive }) =>
                `flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                  isActive 
                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`
              }>
              <span className="text-xl">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100">
          <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-4 italic px-2">Architect: Dr. Abhishek</p>
          <div className="bg-slate-50 rounded-3xl p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black">
                {user?.name?.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{user?.name}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{user?.state || 'CENTRAL_NODE'}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-500 hover:bg-white hover:text-primary transition-all">
              <FiLogOut /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* ====== MAIN CONTENT AREA ====== */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Navbar (Mobile & Global Actions) */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-12 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 text-slate-600">
              <FiMenu size={24} />
            </button>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tighter hidden sm:block">
              Voter <span className="text-primary italic">Workspace</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-slate-50 rounded-full px-4 py-2 border border-slate-100">
              <FiSearch className="text-slate-400 mr-2" />
              <input type="text" placeholder="Quick search..." className="bg-transparent border-none text-xs font-bold outline-none w-40 placeholder:text-slate-300" />
            </div>
            <button className="p-2.5 rounded-full bg-slate-50 border border-slate-100 text-slate-400 hover:text-primary relative">
              <FiBell />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-12 relative">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* ====== MOBILE MENU OVERLAY ====== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm lg:hidden" />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="fixed top-0 left-0 z-50 h-full w-72 bg-white flex flex-col lg:hidden">
              <div className="p-8 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-black text-xs">EB</div>
                    <span className="font-bold uppercase italic tracking-tight">Electro Bhai</span>
                  </div>
                  <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400"><FiX size={20} /></button>
                </div>
              </div>
              <nav className="flex-1 px-4 py-6 space-y-1">
                {NAV_ITEMS.map(({ path, icon, label, end }) => (
                  <NavLink key={path} to={path} end={end} onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold ${isActive ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' : 'text-slate-500'}`
                    }>
                    {icon} {label}
                  </NavLink>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
