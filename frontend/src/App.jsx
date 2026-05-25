import React, { useState, useEffect, useContext } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import WhatsAppButton from './components/WhatsAppButton';
import { AuthContext } from './context/AuthContext';

function App() {
  const [view, setView] = useState('home'); // views: 'home', 'login', 'admin'
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const { isAuthenticated, loading } = useContext(AuthContext);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  // Handle Navbar redirects
  const handleNavClick = (viewName, hash) => {
    setView(viewName);
    if (hash) {
      // Small timeout to allow component rendering before scroll trigger
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleLoginSuccess = () => {
    setView('admin');
  };

  // If session is loading, show premium spinner
  if (loading) {
    return (
      <div className="app-boot-loading">
        <svg viewBox="0 0 50 50" className="spinner-svg">
          <circle cx="25" cy="25" r="20" fill="none" stroke="url(#spinnerGrad)" strokeWidth="4" />
          <defs>
            <linearGradient id="spinnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0d9488" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
        </svg>
        <p>JJ Dental Clinic</p>
        <style>{`
          .app-boot-loading {
            height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1rem;
            background-color: var(--bg-primary);
            color: var(--text-primary);
            font-family: var(--font-heading);
            font-weight: 700;
          }
          .spinner-svg {
            width: 50px;
            height: 50px;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Dynamic Navbar */}
      <Navbar onNavClick={handleNavClick} currentView={view} />

      {/* Primary Routing view state */}
      <div className="app-content-viewport">
        {view === 'home' && (
          <Home 
            isConsultationOpen={isConsultationOpen} 
            setIsConsultationOpen={setIsConsultationOpen}
            onBookingNavTrigger={() => handleNavClick('home', '#booking')}
          />
        )}
        
        {view === 'login' && (
          <AdminLogin onLoginSuccess={handleLoginSuccess} />
        )}
        
        {view === 'admin' && (
          isAuthenticated ? <AdminDashboard /> : <AdminLogin onLoginSuccess={handleLoginSuccess} />
        )}
      </div>

      {/* Hide general elements in Admin Dashboard View */}
      {view !== 'admin' && (
        <>
          <Footer onNavClick={handleNavClick} />
          <WhatsAppButton />
        </>
      )}

      <style>{`
        .app-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .app-content-viewport {
          flex-grow: 1;
        }
      `}</style>
    </div>
  );
}

export default App;
