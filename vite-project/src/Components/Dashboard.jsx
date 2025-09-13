import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [foods, setFoods] = useState([]);
  useEffect(() => {
    axios.get('/api/orders')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
         axios.get('/api/user').then(res => setUsers(res.data))
      .catch(err => console.error(err));
         axios.get('/api/foodinformation').then(res => setFoods(res.data))
      .catch(err => console.error(err));
  }, []);

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalprice, 0);

  return (
    <>
    <Navbar />
  <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="dashboard-stats">
        <div className="stat-card">
          <p>Total Orders</p>
          <p className="stat-value">{orders.length}</p>
        </div>
        <div className="stat-card">
          <p>Total Revenue</p>
          <p className="stat-value">${totalRevenue.toFixed(2)}</p>
        </div>
          <div className="stat-card">
          <p>Total Users</p>
          <p className="stat-value">{users.length}</p>
        </div>
         <div className="stat-card">
          <p>Total FoodItems</p>
          <p className="stat-value">{foods.length}</p>
        </div>
      </div>
    </div>
    </>
  );
}

export default Dashboard;
