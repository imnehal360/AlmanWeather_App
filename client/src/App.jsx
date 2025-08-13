import { useEffect, useState } from 'react';

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>MERN Starter</h1>
      <p>Backend health:</p>
      <pre style={{ background: '#f8f8f8', padding: 12 }}>
        {error ? `Error: ${error}` : JSON.stringify(health, null, 2)}
      </pre>
    </div>
  );
}

export default App;
