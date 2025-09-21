import React from 'react';
import { useNavigate } from 'react-router-dom';
export default function MainPage() {
  const navigate = useNavigate();
  return (

    <div style={styles.pageContainer}>
      <header style={styles.header}>
        <h1 style={styles.title}>Cryptix</h1>
        <p style={styles.tagline}>Unlock the secrets of cryptography while earning digital rewards.</p>
      </header>
      <main style={styles.mainCard} className="interactive-card">
        <h2 style={styles.heading}>Your Cryptography Adventure Begins Here</h2>
        <p style={styles.description}>
          Master classical and modern cryptography concepts with interactive challenges.  
          Earn blockchain-backed NFT badges to prove your skills.
        </p>
        <button
          style={styles.button}
          onClick={() =>navigate('/cypher1')}
          className="interactive-button"
        >
          Start Learning Now
        </button>
      </main>
      <footer style={styles.footer}>&copy; {new Date().getFullYear()} Cryptix. All rights reserved.</footer>

      <style>{`
        @keyframes gradientShift {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }

        .interactive-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .interactive-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }

        .interactive-button {
          transition: all 0.3s ease;
          border: none;
          outline: none;
        }
        .interactive-button:hover, .interactive-button:focus {
          background-color: #657eff;
          transform: scale(1.05);
          box-shadow: 0 8px 20px rgba(101, 126, 255, 0.5);
        }
        .interactive-button:active {
          transform: scale(0.95);
        }

        .title-glow {
          text-shadow: 0 0 8px #4e7dff, 0 0 16px #657eff;
        }
      `}</style>
    </div>
  );
}

const styles = {
  pageContainer: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
    background: 'linear-gradient(-45deg, #1b2735, #090a0f, #1e2f4f, #253b74)',
    backgroundSize: '400% 400%',
    animation: 'gradientShift 15s ease infinite',
    color: '#f0f0f0',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    boxSizing: 'border-box',
    overflow: 'hidden',
    textAlign: 'center',
  },
  header: {
    maxWidth: 1200,
    marginBottom: '3rem',
    width: '100%',
  },
  title: {
    fontSize: '3.5rem',
    fontWeight: '900',
    letterSpacing: '4px',
    margin: 0,
    marginBottom: '0.5rem',
    filter: 'drop-shadow(0 0 5px #4e7dff)',
  },
  tagline: {
    fontSize: '1.3rem',
    fontWeight: '500',
    color: '#a0a0a0',
  },
  mainCard: {
    width: '100%',
    maxWidth: 900,
    backgroundColor: '#202839',
    borderRadius: '14px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.7)',
    padding: '2rem',
    flexShrink: 0,
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '1rem',
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    marginBottom: '2rem',
    color: '#cad2f7',
  },
  button: {
    backgroundColor: '#4e7dff',
    borderRadius: '10px',
    padding: '1rem 2rem',
    fontSize: '1.2rem',
    color: '#fff',
    fontWeight: '700',
    cursor: 'pointer',
  },
  footer: {
    marginTop: 'auto',
    padding: '1rem 0',
    fontSize: '0.9rem',
    color: '#6a6a6a',
    width: '100%',
  },
};
