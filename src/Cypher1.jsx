import React, { useState } from 'react';
import cypher1 from './assets/cypher1.jpeg';
import { useNavigate } from 'react-router-dom';

export default function Cypher1() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === 'trojan') {
      navigate('/cypher2'); // React Router navigation
    } else {
      alert('Incorrect password');
    }
  };

  return (
    <div style={styles.pageContainer}>
      {/* Hint icon with popup */}
      <div style={styles.hintIconWrapper}>
        <button
          onClick={() => setShowHint(prev => !prev)}
          style={styles.hintButton}
          aria-label="Toggle zoom hint"
        >
          <i className="fa-regular fa-lightbulb" style={{ fontSize: 20 }}></i>
        </button>
        {showHint && <div style={styles.hintPopup}>Zoom in</div>}
      </div>

      <div style={styles.imageContainer}>
        <img src={cypher1} alt="cypher1" style={styles.image} />
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label htmlFor="password" style={styles.label}>
          Enter the password:
        </label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter text"
          style={styles.input}
          required
        />
        <button
          type="submit"
          style={styles.button}
          className="interactive-button"
        >
          Submit
        </button>
      </form>

   <style>{`
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes popIn {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .interactive-button {
    transition: all 0.3s ease;
    box-shadow: 0 0 0 rgba(78, 125, 255, 0);
  }
  .interactive-button:hover,
  .interactive-button:focus {
    background-color: #657eff;
    box-shadow: 0 8px 20px rgba(101, 126, 255, 0.5);
    transform: scale(1.05);
    outline: none;
  }
  .interactive-button:active {
    transform: scale(0.95);
  }
`}</style>

    </div>
  );
}

const styles = {
  pageContainer: {
    position: 'relative', // needed for absolute hint position
    width: '100vw',
    height: '100vh',
    backgroundColor: '#202839',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '1rem',
    boxSizing: 'border-box',
    animation: 'fadeInUp 0.6s ease forwards',
    color: '#cad2f7',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  hintIconWrapper: {
    position: 'absolute',
    top: 20,
    right: 20,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 1000,
    userSelect: 'none',
  },
  hintButton: {
    backgroundColor: '#4e7dff',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: 36,
    height: 36,
    cursor: 'pointer',
    outline: 'none',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 0,
  },
hintPopup: {
  marginTop: 12,
  backgroundColor: '#4e7dff',
  color: 'white',
  padding: '14px 22px',
  borderRadius: 14,
  fontSize: 16,
  fontWeight: '600',
  boxShadow: '0 8px 24px rgba(78, 125, 255, 0.6)',
  whiteSpace: 'normal',
  maxWidth: 180,
  textAlign: 'center',
  cursor: 'default',
  userSelect: 'none',
  transition: 'transform 0.3s ease, opacity 0.3s ease',
  transformOrigin: 'top center',
  animation: 'popIn 0.3s ease forwards',
  position: 'relative',
  zIndex: 1100,
},

  imageContainer: {
    flexGrow: 4,
    width: '100%',
    maxWidth: 600,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: 12,
    boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
  },
  form: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 400,
    display: 'flex',
    flexDirection: 'column',
    animation: 'fadeInUp 0.9s ease forwards',
  },
  label: {
    marginBottom: '0.5rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#90a4ff',
  },
  input: {
    padding: '12px 15px',
    marginBottom: '1.2rem',
    borderRadius: 8,
    border: '1px solid #4e7dff',
    fontSize: '1rem',
    outline: 'none',
    color: '#f0f7ff',
    backgroundColor: '#2a3350',
    transition: 'border-color 0.3s ease',
  },
  button: {
    padding: '12px 0',
    backgroundColor: '#4e7dff',
    color: '#fff',
    fontWeight: '700',
    fontSize: '1.1rem',
    borderRadius: 10,
    border: 'none',
    cursor: 'pointer',
  },
};
