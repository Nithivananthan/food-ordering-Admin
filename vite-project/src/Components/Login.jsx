import React, { useState } from 'react';
import axios from 'axios';

function Login({ handleLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); 
  const [loading, setLoading] = useState(false); 

  const submitLogin = async (e) => {
    e.preventDefault();
    setLoading(true); 
    setError('');
    try {
      const res = await axios.post('/api/admin/login', { email, password });
      handleLogin(res.data.token);
    } catch (err) {
  
      const errorMessage = err.response?.data || 'Login failed. Please try again.';
      setError(errorMessage);
      console.error(err);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="login-container">
      <h2>Admin Login</h2>
      <form onSubmit={submitLogin}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required disabled={loading} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required disabled={loading} /><br />
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default Login;