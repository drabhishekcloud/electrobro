// ── Election Buddy — Frontend Application ──────────────────────────
import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { UserProvider, useUser } from './context/UserContext';
import './index.css';

// ── Eager loads (critical path) ──
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import BackgroundMesh from './components/BackgroundMesh';

// ── Lazy loads (code-split per route) ──
const SetupPage = lazy(() => import('./pages/SetupPage'));
const DashboardLayout = lazy(() => import('./layouts/DashboardLayout'));
const OverviewPage = lazy(() => import('./pages/OverviewPage'));
const TimelinePage = lazy(() => import('./pages/TimelinePage'));
const ChatPage = lazy(() => import('./pages/ChatPage'));
const BoothPage = lazy(() => import('./pages/BoothPage'));
const ECIMapPage = lazy(() => import('./pages/ECIMapPage'));
const ParliamentPage = lazy(() => import('./pages/ParliamentPage'));
const ScenarioPage = lazy(() => import('./pages/ScenarioPage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const TranslatorPage = lazy(() => import('./pages/TranslatorPage'));

function LoadingScreen({ text = 'Loading' }) {
  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center">
      <div className="text-center">
        <div className="w-14 h-14 border-4 border-primary/10 border-t-primary rounded-full animate-spin mx-auto mb-4" />
        <p className="text-text-secondary text-sm font-bold uppercase tracking-widest">{text}</p>
      </div>
    </div>
  );
}

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-full min-h-[50vh]">
      <div className="w-8 h-8 border-4 border-primary/10 border-t-primary rounded-full animate-spin mx-auto" />
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, loading } = useUser();
  if (loading) return <LoadingScreen text="Verifying Session" />;
  if (!user) return <Navigate to="/auth" replace />;
  if (!user.profileCompleted) return <Navigate to="/setup" replace />;
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

function AuthRequired({ children }) {
  const { user, loading } = useUser();
  if (loading) return <LoadingScreen text="Verifying Session" />;
  if (!user) return <Navigate to="/auth" replace />;
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

function AppRoutes() {
  const { user, loading } = useUser();
  if (loading) return <LoadingScreen text="Initializing" />;
  
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={user ? (user.profileCompleted ? <Navigate to="/dashboard" replace /> : <Navigate to="/setup" replace />) : <AuthPage />} />
      <Route path="/setup" element={<AuthRequired>{user?.profileCompleted ? <Navigate to="/dashboard" replace /> : <SetupPage />}</AuthRequired>} />
      
      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<OverviewPage />} />
        <Route path="timeline" element={<TimelinePage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="booth" element={<BoothPage />} />
        <Route path="eci-map" element={<ECIMapPage />} />
        <Route path="parliament" element={<ParliamentPage />} />
        <Route path="scenarios" element={<ScenarioPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="translator" element={<TranslatorPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <UserProvider>
      <Router>
        <BackgroundMesh />
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#fff',
              color: '#0f172a',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              fontSize: '14px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            },
          }}
        />
      </Router>
    </UserProvider>
  );
}

export default App;
