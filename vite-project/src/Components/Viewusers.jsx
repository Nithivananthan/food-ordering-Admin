import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/user')
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading-message">Loading users...</div>;
  }
  
  return (
    <>
     <Navbar/>
    <div className="users-page-container">
      <h2>User Management</h2>
      {users.length === 0 ? (
        <p className="no-users-message">No users to display.</p>
      ) : (
        <div className="users-list-grid">
          {users.map(user => (
            <div className="user-card" key={user._id}>
              <span className="user-icon">👤</span> 
              <div className="user-details">
                <strong>{user.username}</strong>
                <span>{user.email}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
}

export default UsersList;