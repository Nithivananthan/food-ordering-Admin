import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Components/Login'
import Dashboard from './Components/Dashboard';
import Orders from './Components/Order';
import Users from './Components/Viewusers'
import Addfood  from './Components/Addfood'
import FoodList from './Components/FoodList';
import EditFood from './Components/EditFood';
import './App.css'
function App() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || null);

  const handleLogin = (token) => {
    setToken(token);
    localStorage.setItem('adminToken', token);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Login handleLogin={handleLogin} />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/orders" element={token ? <Orders /> : <Navigate to="/" />} />
        <Route path='/users' element={<Users/>}/>
        <Route path='/foodadd' element={<Addfood/>}/>
        <Route path='/foodlist' element={<FoodList/>}/>
        <Route path='/food/edit/:id' element={<EditFood/>}/>
      </Routes> 
    </Router>
  );
}

export default App;
