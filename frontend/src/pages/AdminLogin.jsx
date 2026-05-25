import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Lock, Mail, ShieldAlert, KeyRound, Stethoscope } from 'lucide-react';

const AdminLogin = ({ onLoginSuccess }) => {
  const { login, isAuthenticated, loading } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // If already authenticated, redirect to dashboard trigger
  useEffect(() => {
    if (isAuthenticated) {
      onLoginSuccess();
    }
  }, [isAuthenticated, onLoginSuccess]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoginLoading(true);

    const result = await login(email, password);

    setLoginLoading(false);

    if (result.success) {
      onLoginSuccess();
    } else {
      setError(result.message || 'Invalid email or password.');
    }
  };

  return (
    <div className="login-wrapper section-padding">
      <div className="container login-container">
        
        {/* Glassmorphism Login Card */}
        <div className="login-card card glass animate-fade-in">
          
          <div className="login-header">
            <div className="logo">
              <Stethoscope size={32} className="logo-icon" />
              <span>JJ Dental Clinic</span>
            </div>
            <h2>Staff Portal Login</h2>
            <p>Access the administrative dashboard to review appointments and update content copy.</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="login-error animate-fade-in">
                <ShieldAlert size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="login-email">Staff Email</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input 
                  type="email" 
                  id="login-email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. admin@jjdental.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="login-pass">Security Password</label>
              <div className="input-with-icon">
                <KeyRound size={18} className="input-icon" />
                <input 
                  type="password" 
                  id="login-pass"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loginLoading}>
              <Lock size={16} />
              <span>{loginLoading ? 'Authenticating...' : 'Sign In To Panel'}</span>
            </button>
          </form>

          <div className="login-card-footer">
            <p>Authorized personnel only. Sessions are logged.</p>
            <p className="credential-note">Demo Admin Credentials: <strong>admin@jjdental.com</strong> / <strong>admin123</strong></p>
          </div>

        </div>

      </div>

      <style>{`
        .login-wrapper {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-primary) 100%);
        }

        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }

        .login-card {
          width: 100%;
          max-width: 480px;
          padding: 3rem;
          box-shadow: var(--card-shadow);
        }

        @media (max-width: 576px) {
          .login-card {
            padding: 1.75rem;
          }
        }

        .login-header {
          text-align: center;
          margin-bottom: 2.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        .login-header h2 {
          font-size: 1.6rem;
          color: var(--text-primary);
        }

        .login-header p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.4;
        }

        .login-header .logo {
          margin-bottom: 0.5rem;
        }

        .input-with-icon {
          position: relative;
        }

        .input-icon {
          position: absolute;
          top: 13px;
          left: 14px;
          color: var(--text-muted);
        }

        .input-with-icon .form-control {
          padding-left: 2.75rem;
        }

        .login-error {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background-color: rgba(239, 68, 68, 0.1);
          color: var(--danger);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          font-weight: 550;
        }

        .login-card-footer {
          text-align: center;
          margin-top: 2rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .credential-note {
          background-color: var(--bg-tertiary);
          padding: 0.5rem;
          border-radius: 4px;
          color: var(--text-secondary);
          font-size: 0.8rem;
          border: 1px dashed var(--border-color);
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;
