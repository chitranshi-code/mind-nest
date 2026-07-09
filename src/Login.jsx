import { useState } from 'react';
export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  
  // Rotating affirmations
  const affirmations = [
    "You deserve to feel better 🌱",
    "Progress over perfection ✨",
    "Your wellness matters 💫",
    "Be kind to yourself 🤍",
    "Growth takes time and that's okay 🌿",
    "You're exactly where you need to be 🌊",
    "Healing is a journey, not a destination 🦋",
    "You are stronger than you think 💪",
  ];
  
  const [currentAffirmation] = useState(
    affirmations[Math.floor(Math.random() * affirmations.length)]
  );

   const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login for 1.5 seconds
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess?.();
    }, 1500);
  };

  const handleGoogleLogin = () => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess?.();
    }, 1000);
  };

  return (
    <div style={styles.container}>
      {/* Decorative background elements */}
      <div style={styles.bgCircle1}></div>
      <div style={styles.bgCircle2}></div>
      <div style={styles.bgCircle3}></div>

      <div style={styles.card}>
        {/* Header section */}
        <div style={styles.header}>
          <div style={styles.icon}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M24 4C13.06 4 4 13.06 4 24s9.06 20 20 20 20-9.06 20-20S34.94 4 24 4zm0 36c-8.84 0-16-7.16-16-16s7.16-16 16-16 16 7.16 16 16-7.16 16-16 16z"
                fill="#d4a574"
              />
              <path
                d="M24 12c-6.63 0-12 5.37-12 12s5.37 12 12 12 12-5.37 12-12-5.37-12-12-12zm0 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"
                fill="#d4a574"
              />
            </svg>
          </div>
          <h1 style={styles.title}>Welcome Back</h1>
          <p style={styles.subtitle}>Your safe space for growth and self-compassion</p>
          <p style={styles.affirmation}>{currentAffirmation}</p>
        </div>

        {/* Form section */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Email field */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label>
            <div
              style={{
                ...styles.inputWrapper,
                borderColor: focusedField === 'email' ? '#c9956f' : '#e8dcc8',
                boxShadow: focusedField === 'email' ? '0 0 0 3px rgba(201, 149, 111, 0.1)' : 'none',
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                placeholder="you@example.com"
                required
                style={styles.input}
              />
            </div>
            {focusedField === 'email' && (
              <p style={styles.helpText}>We keep your information private & secure 🔒</p>
            )}
          </div>

          {/* Password field */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <div
              style={{
                ...styles.inputWrapper,
                borderColor: focusedField === 'password' ? '#c9956f' : '#e8dcc8',
                boxShadow: focusedField === 'password' ? '0 0 0 3px rgba(201, 149, 111, 0.1)' : 'none',
              }}
            >
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                placeholder="••••••••"
                required
                style={styles.input}
              />
            </div>
            {focusedField === 'password' && (
              <p style={styles.helpText}>Your privacy is our priority 🛡️</p>
            )}
          </div>

          {/* Remember me & Forgot password */}
          <div style={styles.options}>
            <label style={styles.checkbox}>
              <input type="checkbox" style={styles.checkboxInput} />
              <span>Remember me</span>
            </label>
            <a href="#" style={styles.forgotLink}>Forgot password?</a>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.button,
              opacity: isLoading ? 0.8 : 1,
              transform: isLoading ? 'scale(0.98)' : 'scale(1)',
            }}
          >
            {isLoading ? (
              <span style={styles.loadingState}>
                <span style={styles.spinner}></span>
                Logging in...
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Divider */}
        <div style={styles.divider}>
          <span style={styles.dividerText}>or</span>
        </div>

        {/* Social login */}
        <button type="button" onClick={handleGoogleLogin} disabled={isLoading} style={{ ...styles.socialButton, opacity: isLoading ? 0.75 : 1 }}>
          <span style={styles.socialIcon}>👤</span>
          {isLoading ? 'Connecting...' : 'Continue with Google'}
        </button>

        {/* Footer */}
        <p style={styles.footer}>
          Don't have an account?{' '}
          <a href="#" style={styles.signupLink}>Create one today</a>
        </p>

        {/* Supportive message */}
        <div style={styles.supportiveBox}>
          <span style={styles.supportiveIcon}>✨</span>
          <p style={styles.supportiveText}>
            {isLoading ? "Connecting you to your wellness journey..." : "Every step counts. You're doing great."}
          </p>
        </div>

        {/* Additional encouragement */}
        <div style={styles.encouragementBox}>
          <p style={styles.encouragementText}>💭 Remember: There's no rush. Healing unfolds at its own pace.</p>
        </div>
      </div>

      {/* Floating affirmation in background */}
      <div style={styles.floatingText}>Take care of yourself 🌸</div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #faf7f2 0%, #f3ede4 100%)',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    position: 'relative',
    overflow: 'hidden',
  },

  // Decorative background circles
  bgCircle1: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(212, 165, 116, 0.15) 0%, transparent 70%)',
    top: '-100px',
    right: '-100px',
    pointerEvents: 'none',
  },

  bgCircle2: {
    position: 'absolute',
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(230, 190, 150, 0.12) 0%, transparent 70%)',
    bottom: '50px',
    left: '-50px',
    pointerEvents: 'none',
  },

  bgCircle3: {
    position: 'absolute',
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(201, 149, 111, 0.08) 0%, transparent 70%)',
    top: '50%',
    right: '10%',
    pointerEvents: 'none',
  },

  card: {
    background: '#ffffff',
    borderRadius: '24px',
    padding: '48px 40px',
    maxWidth: '420px',
    width: '90%',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
    position: 'relative',
    zIndex: 1,
    animation: 'slideUp 0.6s ease-out',
  },

  header: {
    textAlign: 'center',
    marginBottom: '40px',
    animation: 'fadeInDown 0.8s ease-out',
  },

  icon: {
    width: '64px',
    height: '64px',
    margin: '0 auto 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #f5e6d3 0%, #ecd9c4 100%)',
    borderRadius: '50%',
    animation: 'float 3s ease-in-out infinite',
  },

  title: {
    fontSize: '28px',
    fontWeight: '600',
    color: '#2c2c2c',
    margin: '0 0 8px',
    letterSpacing: '-0.5px',
  },

  subtitle: {
    fontSize: '14px',
    color: '#8b7d6b',
    margin: 0,
    lineHeight: '1.5',
  },

  affirmation: {
    fontSize: '14px',
    color: '#d4a574',
    margin: '12px 0 0',
    fontStyle: 'italic',
    fontWeight: '500',
    animation: 'fadeInUp 0.8s ease-out 0.2s both',
  },

  form: {
    marginBottom: '28px',
  },

  fieldGroup: {
    marginBottom: '20px',
    animation: 'fadeInUp 0.6s ease-out',
  },

  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: '#2c2c2c',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },

  inputWrapper: {
    border: '2px solid #e8dcc8',
    borderRadius: '12px',
    padding: '12px 16px',
    transition: 'all 0.3s ease',
    background: '#fafbf9',
  },

  input: {
    width: '100%',
    border: 'none',
    background: 'transparent',
    fontSize: '14px',
    color: '#2c2c2c',
    outline: 'none',
    fontFamily: 'inherit',
  },

  helpText: {
    fontSize: '12px',
    color: '#d4a574',
    marginTop: '6px',
    margin: '6px 0 0',
    fontStyle: 'italic',
    animation: 'fadeInUp 0.3s ease-out',
  },

  options: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    fontSize: '13px',
    animation: 'fadeInUp 0.6s ease-out 0.1s both',
  },

  checkbox: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#8b7d6b',
    cursor: 'pointer',
    userSelect: 'none',
  },

  checkboxInput: {
    width: '16px',
    height: '16px',
    cursor: 'pointer',
    accentColor: '#c9956f',
  },

  forgotLink: {
    color: '#c9956f',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.3s ease',
  },

  button: {
    width: '100%',
    padding: '14px 16px',
    background: 'linear-gradient(135deg, #d4a574 0%, #c9956f 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 24px rgba(212, 165, 116, 0.3)',
    animation: 'fadeInUp 0.6s ease-out 0.2s both',
  },

  loadingState: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },

  spinner: {
    display: 'inline-block',
    width: '14px',
    height: '14px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTop: '2px solid white',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },

  divider: {
    position: 'relative',
    margin: '28px 0',
    textAlign: 'center',
  },

  dividerText: {
    fontSize: '13px',
    color: '#8b7d6b',
    background: '#ffffff',
    padding: '0 12px',
    position: 'relative',
    zIndex: 1,
  },

  socialButton: {
    width: '100%',
    padding: '12px 16px',
    background: '#fafbf9',
    border: '2px solid #e8dcc8',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#2c2c2c',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    animation: 'fadeInUp 0.6s ease-out 0.3s both',
  },

  socialIcon: {
    fontSize: '18px',
  },

  footer: {
    textAlign: 'center',
    fontSize: '13px',
    color: '#8b7d6b',
    margin: '20px 0 0',
    animation: 'fadeInUp 0.6s ease-out 0.4s both',
  },

  signupLink: {
    color: '#c9956f',
    textDecoration: 'none',
    fontWeight: '600',
    transition: 'color 0.3s ease',
  },

  supportiveBox: {
    marginTop: '24px',
    padding: '16px',
    background: 'linear-gradient(135deg, #fff9f0 0%, #f8f3ed 100%)',
    borderRadius: '12px',
    textAlign: 'center',
    borderLeft: '4px solid #d4a574',
    animation: 'fadeInUp 0.6s ease-out 0.5s both',
  },

  supportiveIcon: {
    fontSize: '20px',
    display: 'block',
    marginBottom: '8px',
  },

  supportiveText: {
    fontSize: '13px',
    color: '#8b7d6b',
    margin: 0,
    fontStyle: 'italic',
  },

  encouragementBox: {
    marginTop: '16px',
    padding: '14px',
    background: 'rgba(212, 165, 116, 0.05)',
    borderRadius: '10px',
    borderLeft: '3px solid #e6be96',
    animation: 'fadeInUp 0.6s ease-out 0.6s both',
  },

  encouragementText: {
    fontSize: '12px',
    color: '#8b7d6b',
    margin: 0,
    lineHeight: '1.6',
  },

  floatingText: {
    position: 'absolute',
    fontSize: '13px',
    color: '#c9956f',
    opacity: 0.4,
    pointerEvents: 'none',
    fontStyle: 'italic',
    bottom: '40px',
    left: '40px',
    animation: 'float 4s ease-in-out infinite',
  },
};

// Add CSS animations as a style tag
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-8px);
    }
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  input::placeholder {
    color: #c4b5a0;
  }

  a {
    transition: all 0.3s ease;
  }

  button:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 32px rgba(212, 165, 116, 0.4) !important;
  }

  button:active {
    transform: translateY(0);
  }
`;
document.head.appendChild(styleSheet);
