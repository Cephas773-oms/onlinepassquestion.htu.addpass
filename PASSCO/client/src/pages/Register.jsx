import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api.js';

function Register({ onRegister }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const { data } = await registerUser(form);
      localStorage.setItem('htu-token', data.token);
      onRegister(data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 520, margin: '0 auto' }}>
      <h1 className="page-title">Register</h1>
      <form className="flex-col" style={{ gap: 16 }} onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Name</label>
          <input name="name" type="text" value={form.name} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </div>
        {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
        <button className="primary" type="submit">Create account</button>
      </form>
    </div>
  );
}

export default Register;
