import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../lib/api';
import { setToken } from '../lib/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setToken(data.token);
      nav('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={submit} className="mt16">
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />
        <label className="mt8">Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" required minLength={6} />
        {error && <p className="mt8" style={{color:'crimson'}}>{error}</p>}
        <button className="btn primary mt16">Login</button>
      </form>
      <p className="mt16">No account? <Link to="/register">Register</Link></p>
    </div>
  );
}