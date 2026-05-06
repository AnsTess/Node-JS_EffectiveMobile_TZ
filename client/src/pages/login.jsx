import axios from 'axios'
import React from 'react'
import { useState } from "react"
import { useNavigate } from 'react-router-dom'

import server from '../api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await server.post('/log', { email, password });
    localStorage.setItem('token', res.data.token);
    alert('Loged in')
  } catch {
    alert('Login error');
  }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login