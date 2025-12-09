// src/Components/Auth/ResetPasswordConfirm.tsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
} from 'react-icons/fi';
import { resetPassword } from '../../services/authService';

const ResetPasswordConfirm = () => {
  const nav = useNavigate();
  const { token } = useParams<{ token: string }>();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const passwordRef = useRef<HTMLInputElement>(null);
  useEffect(() => passwordRef.current?.focus(), []);

  /* dark-mode hook */
  useEffect(() => {
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  }, []);

  /* password strength hint */
  const strength =
    password.length > 7 ? 'Strong' : password.length > 4 ? 'Medium' : 'Weak';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password || !confirmPassword) {
      return setError('Please fill in both password fields.');
    }

    if (password.length < 8) {
      return setError('Password must be at least 8 characters long.');
    }

    if (password !== confirmPassword) {
      return setError('Passwords do not match.');
    }

    if (!token) {
      return setError('Invalid reset token.');
    }

    setError('');
    setLoading(true);
    try {
      await resetPassword(token, password);
      setSuccess(true);
      setTimeout(() => nav('/login'), 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <main className="login-root">
        {/* LEFT */}
        <section className="panel left">
          <div className="aurora" />
          <div className="hero">
            <h1 className="title">
              Med<span>Flow</span>
            </h1>
            <p className="subtitle">Set your new password</p>
          </div>
        </section>

        {/* RIGHT */}
        <section className="panel right">
          <form onSubmit={handleSubmit} className="glass-card" noValidate>
            <div className="form-header">
              <h2>Reset Password</h2>
              <p>Enter your new password</p>
            </div>

            {error && <div className="error-pill">{error}</div>}

            {success ? (
              <div style={{
                background: 'rgba(16, 185, 129, 0.12)',
                color: 'var(--c-success)',
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                <FiCheckCircle size={32} />
                <div>
                  <strong>Password reset successful!</strong>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem', opacity: 0.8 }}>
                    Redirecting to login...
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="input-group">
                  <FiLock className="icon" />
                  <input
                    ref={passwordRef}
                    id="password"
                    type={showPwd ? 'text' : 'password'}
                    placeholder=" "
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <label htmlFor="password">New Password</label>
                  <button
                    type="button"
                    className="reveal"
                    onClick={() => setShowPwd((s) => !s)}
                  >
                    {showPwd ? <FiEyeOff /> : <FiEye />}
                  </button>
                  <span className={`strength ${strength.toLowerCase()}`}>
                    {password && strength}
                  </span>
                </div>

                <div className="input-group">
                  <FiLock className="icon" />
                  <input
                    id="confirmPassword"
                    type={showConfirmPwd ? 'text' : 'password'}
                    placeholder=" "
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <button
                    type="button"
                    className="reveal"
                    onClick={() => setShowConfirmPwd((s) => !s)}
                  >
                    {showConfirmPwd ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading || success}
                  className={`submit-btn ${success ? 'success' : ''}`}
                >
                  {success ? (
                    <span className="checkmark" />
                  ) : loading ? (
                    <span className="spinner" />
                  ) : (
                    'Reset Password'
                  )}
                </button>
              </>
            )}

            <div className="form-footer">
              <span>Remember your password?</span>
              <button
                type="button"
                onClick={() => nav('/login')}
                className="link"
              >
                Sign In
              </button>
            </div>
          </form>
        </section>
      </main>

      <style>{`
        :root {
          --c-bg: #f5f7ff;
          --c-card: rgba(255, 255, 255, 0.55);
          --c-text: #1e1e2d;
          --c-primary: #4f46e5;
          --c-primary-light: #818cf8;
          --c-error: #ef4444;
          --c-success: #10b981;
          --radius: 16px;
          --shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }
        html.dark {
          --c-bg: #0f0f1a;
          --c-card: rgba(26, 26, 42, 0.55);
          --c-text: #f5f7ff;
        }
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: var(--c-bg);
          color: var(--c-text);
          transition: background 0.3s ease;
        }
        .login-root {
          display: flex;
          height: 100vh;
          overflow: hidden;
        }
        .panel {
          flex: 1;
          display: grid;
          place-items: center;
          position: relative;
        }
        .left {
          background: transparent;
        }
        .aurora {
          position: absolute;
          inset: -200px;
          background: radial-gradient(
              400px at 70% 30%,
              var(--c-primary-light) 0%,
              transparent 70%
            ),
            radial-gradient(
              350px at 30% 70%,
              var(--c-primary) 0%,
              transparent 70%
            );
          filter: blur(80px);
          opacity: 0.35;
          animation: aurora 12s ease-in-out infinite alternate;
        }
        @keyframes aurora {
          0% {
            transform: rotate(0deg) scale(1);
          }
          100% {
            transform: rotate(360deg) scale(1.2);
          }
        }
        .hero {
          z-index: 2;
          text-align: center;
        }
        .title {
          font-size: 3rem;
          font-weight: 800;
          letter-spacing: -1px;
          margin: 0 0 0.5rem;
        }
        .title span {
          color: var(--c-primary);
        }
        .subtitle {
          font-size: 1.125rem;
          opacity: 0.7;
          margin: 0 0 2rem;
        }
        .glass-card {
          width: 100%;
          max-width: 420px;
          background: var(--c-card);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: var(--radius);
          padding: 2.5rem 2rem;
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .form-header {
          text-align: center;
        }
        .form-header h2 {
          margin: 0 0 0.25rem;
          font-size: 1.75rem;
          font-weight: 700;
        }
        .form-header p {
          margin: 0;
          opacity: 0.6;
        }
        .error-pill {
          background: rgba(239, 68, 68, 0.12);
          color: var(--c-error);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-size: 0.875rem;
          text-align: center;
        }
        .input-group {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-group .icon {
          position: absolute;
          left: 1rem;
          color: var(--c-primary);
          pointer-events: none;
        }
        .input-group input {
          width: 100%;
          padding: 1rem 1rem 1rem 2.75rem;
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.6);
          font-size: 1rem;
          color: var(--c-text);
          transition: border 0.2s ease, box-shadow 0.2s ease;
        }
        html.dark .input-group input {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .input-group input:focus {
          outline: none;
          border-color: var(--c-primary);
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.2);
        }
        .input-group label {
          position: absolute;
          left: 2.75rem;
          top: 1rem;
          color: rgba(0, 0, 0, 0.5);
          pointer-events: none;
          transition: all 0.2s ease;
        }
        html.dark .input-group label {
          color: rgba(255, 255, 255, 0.5);
        }
        .input-group input:not(:placeholder-shown) + label,
        .input-group input:focus + label {
          top: -0.65rem;
          left: 0.75rem;
          font-size: 0.75rem;
          padding: 0 0.25rem;
          background: var(--c-card);
        }
        .reveal {
          position: absolute;
          right: 1rem;
          background: none;
          border: none;
          color: var(--c-primary);
          cursor: pointer;
          padding: 0.25rem;
        }
        .strength {
          position: absolute;
          right: 3rem;
          font-size: 0.75rem;
          font-weight: 600;
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .input-group input:not(:placeholder-shown) ~ .strength {
          opacity: 1;
        }
        .strength.weak {
          color: var(--c-error);
        }
        .strength.medium {
          color: #f59e0b;
        }
        .strength.strong {
          color: var(--c-success);
        }
        .submit-btn {
          margin-top: 0.5rem;
          width: 100%;
          padding: 1rem;
          border: none;
          border-radius: 12px;
          background: var(--c-primary);
          color: #fff;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .submit-btn:not(:disabled):hover {
          background: #3730a3;
          transform: translateY(-2px);
        }
        .submit-btn.success {
          background: var(--c-success);
        }
        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid #fff;
          border-top-color: transparent;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        .checkmark {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #fff;
          display: grid;
          place-items: center;
          position: relative;
        }
        .checkmark::after {
          content: '';
          width: 6px;
          height: 10px;
          border: solid var(--c-success);
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }
        .form-footer {
          text-align: center;
          font-size: 0.875rem;
          opacity: 0.8;
        }
        .link {
          background: none;
          border: none;
          color: var(--c-primary);
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          margin-left: 0.25rem;
        }
        @media (max-width: 768px) {
          .login-root {
            flex-direction: column;
          }
          .left {
            padding: 2rem 1rem;
          }
          .title {
            font-size: 2rem;
          }
          .subtitle {
            font-size: 1rem;
          }
          .glass-card {
            margin: 0 1rem;
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </>
  );
};

export default ResetPasswordConfirm;

