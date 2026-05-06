import axios from 'axios'
import React from 'react'
import { useState } from "react"
import { useNavigate } from 'react-router-dom'

import server from '../api';

const UserById = () => {
  const [userId, setUserId] = useState('');
  const [user, setUser] = useState([]);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await server.get(`/users/${userId}`);
    setUser(res.data)
  } catch {
    alert('forbidden');
  }
  };

  return (
    <div>
    <form onSubmit={handleSubmit}>
      <input value={userId} onChange={e => setUserId(e.target.value)} placeholder="user id" />
      <button type="submit">check user</button>
    </form>
    <div>
      <h2>User</h2>
      {user.map(u => (
  <div key={u.user_id}>
    {u.full_name} | {u.email} | {u.user_role} | {String(u.is_active)}
  </div>
))}
    </div>
    </div>
  );
}

export default UserById