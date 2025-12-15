import React, { useState, useContext, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import AuthContext from './context/AuthContext';
import { ExpenseProvider } from './context/ExpenseContext';
import './styles/global.css';

function App() {
  const { isAuthenticated, getCurrentUser, token } = useContext(AuthContext);
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      getCurrentUser();
    }
    setLoading(false);
  }, [token]);

  // Add `app-ready` class after the page and fonts are loaded so that
  // page-entry animations/transitions can be enabled only after initial
  // layout is stable. This prevents visual jumps on refresh.
  useEffect(() => {
    let cancelled = false;
    const enableWhenReady = async () => {
      if (document.readyState !== 'complete') {
        await new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
      }
      try {
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
      } catch (e) {}
      if (!cancelled) document.body.classList.add('app-ready');
    };
    enableWhenReady();
    return () => { cancelled = true; document.body.classList.remove('app-ready'); };
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      {isAuthenticated ? (
        <ExpenseProvider>
          <Dashboard />
        </ExpenseProvider>
      ) : showRegister ? (
        <Register onSwitchToLogin={() => setShowRegister(false)} />
      ) : (
        <Login onSwitchToRegister={() => setShowRegister(true)} />
      )}
    </div>
  );
}

export default App;
