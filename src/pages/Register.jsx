import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../lib/api';
import { setToken } from '../lib/auth';

export default function Register() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', { email, password, name });
      setToken(data.token);
      nav('/');
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Register failed';
      setError(msg);
    }
  };

  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={submit} className="mt16">
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} type="text" />
        <label className="mt8">Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />
        <label className="mt8">Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" required minLength={6} />
        {error && <p className="mt8" style={{color:'crimson'}}>{error}</p>}
        <button className="btn primary mt16">Create account</button>
      </form>
      <p className="mt16">Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}