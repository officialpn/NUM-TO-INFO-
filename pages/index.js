// File: pages/index.js
import { useState } from 'react';

// Simple Frontend to test the API
export default function Home() {
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Function to call the API
  const handleLookup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      // Call our own API endpoint
      const res = await fetch('/api/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: 'Something went wrong' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Number Info API</h1>
      <form onSubmit={handleLookup}>
        <input 
          type="text" 
          placeholder="Enter Phone Number (e.g., +91...)" 
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ padding: '10px', marginRight: '10px' }}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Lookup'}
        </button>
      </form>
      
      {result && (
        <pre style={{ background: '#f4f4f4', padding: '10px', marginTop: '20px' }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
            }
