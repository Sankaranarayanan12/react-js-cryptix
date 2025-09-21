import React, { useState } from 'react';

// Helper to decrypt Caesar cipher by shifting letters backwards
function caesarDecrypt(cipher, shift) {
  return cipher.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      let code = ((char.charCodeAt(0) - 65 - shift + 26) % 26) + 65;
      return String.fromCharCode(code);
    }
    return char;
  }).join('');
}

export default function CryptoChallenge() {
  const [ciphertext] = useState('KHOOR'); // "HELLO" shifted by 3
  const [shift] = useState(3);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const decrypted = caesarDecrypt(ciphertext, shift);
    if (answer.toUpperCase() === decrypted) {
      setFeedback('Correct! Well done.');
    } else {
      setFeedback('Incorrect, please try again.');
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: 20, fontFamily: 'Arial' }}>
      <h2>Decrypt the Cipher</h2>
      <p>Encrypted message: <strong>{ciphertext}</strong> (Shift: {shift})</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          placeholder="Your decrypted message"
          style={{ width: '100%', padding: 8, fontSize: 16 }}
          required
        />
        <button type="submit" style={{ marginTop: 10, padding: 8, width: '100%' }}>
          Submit
        </button>
      </form>
      {feedback && <p style={{ marginTop: 10 }}>{feedback}</p>}
    </div>
  );
}
