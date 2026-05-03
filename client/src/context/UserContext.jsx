import { createContext, useContext, useState, useEffect } from 'react';
import { getHealth, authGetMe } from '../services/api';

const UserContext = createContext(null);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be inside UserProvider');
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [checklist, setChecklist] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('Election Buddy_token'));
  const [aiStatus, setAiStatus] = useState({ ollama: false, gemini: false, activeProvider: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyAuth = async () => {
      const storedToken = localStorage.getItem('Election Buddy_token');
      const storedUser = localStorage.getItem('Election Buddy_user');

      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await authGetMe();
        if (data.success) {
          setUser(data.data.user);
          setChecklist(data.data.checklist);
        } else {
          clearAuth();
        }
      } catch (e) {
        // RESILIENCE: If backend is down, trust the local storage if it exists
        if (storedUser) {
          console.warn('Backend unavailable, restoring session from local storage');
          try {
            setUser(JSON.parse(storedUser));
          } catch (err) {
            clearAuth();
          }
        } else {
          clearAuth();
        }
      }
      setLoading(false);
    };

    verifyAuth();
  }, []);

  useEffect(() => {
    const checkAI = async () => {
      try {
        const { data } = await getHealth();
        if (data.success) setAiStatus(data.ai);
      } catch (e) {
        console.warn('Backend not available');
      }
    };
    checkAI();
    const interval = setInterval(checkAI, 30000);
    return () => clearInterval(interval);
  }, []);

  const loginUser = (userData, authToken, checklistData = null) => {
    setUser(userData);
    setToken(authToken);
    setChecklist(checklistData);
    localStorage.setItem('Election Buddy_token', authToken);
    localStorage.setItem('Election Buddy_user', JSON.stringify(userData));
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('Election Buddy_user', JSON.stringify(userData));
  };

  const logoutUser = () => {
    clearAuth();
  };

  const clearAuth = () => {
    setUser(null);
    setToken(null);
    setChecklist(null);
    localStorage.removeItem('Election Buddy_token');
    localStorage.removeItem('Election Buddy_user');
  };

  const updateReadinessScore = (score) => {
    if (user) setUser(prev => ({ ...prev, readinessScore: score }));
  };

  return (
    <UserContext.Provider value={{
      user, setUser, checklist, setChecklist, token,
      aiStatus, setAiStatus, loading, setLoading,
      loginUser, logoutUser, updateUser, updateReadinessScore,
    }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
