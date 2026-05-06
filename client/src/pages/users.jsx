import { useEffect, useState } from 'react';
import server from '../api';

export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    server.get('/users')
      .then(res => setUsers(res.data))
      .catch(() => alert('Forbidden'));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {users.map(u => (
        <div key={u.user_id}>{u.user_id} | {u.full_name} | {u.birth_date.split('T')[0]} | {u.email} | {u.user_role}</div>
      ))}
    </div>
  );
}