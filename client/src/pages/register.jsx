import React from 'react'
import { useState } from 'react';
import server from '../api';

const Register = () =>{
    const [form, setForm] = useState({
    full_name: '',
    birth_date: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await server.post('/reg', form, {user_role: 'user'});
      alert('Registered');
    } catch {
      alert('Error');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="full_name" onChange={handleChange} placeholder="Full name" />
      <input type="date" name="birth_date" onChange={handleChange} />
      <input name="email" onChange={handleChange} placeholder="Email" />
      <input type="password" name="password" onChange={handleChange} placeholder="Password" />
      <button type="submit">Register</button>
    </form>
  );
}

export default Register

