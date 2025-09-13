import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';


function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {

    axios.get('/api/orders')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await axios.put(`/api/orders/${orderId}`, { status: newStatus });
     
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order._id === orderId ? res.data : order
        )
      );
      alert(`Order status updated to: ${newStatus}`);
    } catch (err) {
      console.error(err);
      alert('Failed to update order status.');
    }
  };

  const cancelOrder = async (orderId) => {
    try {
      await axios.delete(`/api/orders/${orderId}`);
      setOrders(prev => prev.filter(o => o._id !== orderId));
      alert('Order cancelled');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
    <Navbar />
    <div className="orders-page-container">
      <h1>All Orders</h1>
      {orders.length === 0 ? (
        <p className="no-orders-message">No orders to display.</p>
      ) : (
        <div className="orders-grid">
          {orders.map(order => (
            <div className="order-card" key={order._id}>
              <div className="order-header">
                <h3>Order ID: {order._id.substring(0, 8)}...</h3>
              </div>
              <div className="order-details">
                <p><strong>Customer Name:</strong> {order.name}</p>
                <p><strong>Phone Number:</strong> {order.number}</p>
                <p><strong>Delivery Address:</strong> {order.address}</p>
                <p><strong>Food Item:</strong> {order.foodname}</p>
                <p><strong>Quantity:</strong> {order.foodquantity}</p>
                <p><strong>Total Price:</strong> ${order.totalprice}</p>
                <p><strong>Status:</strong> {order.status || 'Pending'}</p>
              </div>
              <div className="order-actions">
                <select
                  value={order.status || 'Pending'}
                  onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
                <button onClick={() => cancelOrder(order._id)}>Cancel Order</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
}

export default Order;