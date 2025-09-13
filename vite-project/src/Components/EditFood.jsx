import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

function EditFood() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [foodname, setName] = useState('');
  const [fooddescription, setDescription] = useState('');
  const [foodprice, setPrice] = useState('');
  const [foodcategory, setCategory] = useState('');
  const [foodimage, setImage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        const res = await axios.get(`/api/foodinformation/${id}`);
        const food = res.data;
        setName(food.foodname);
        setDescription(food.fooddescription);
        setPrice(food.foodprice);
        setCategory(food.foodcategorie);
        setImage(food.foodimage);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch food data:', err);
        setLoading(false);
        alert('Failed to load food data.');
      }
    };
    fetchFoodData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/foodinformation/${id}`, {
        foodname,
        fooddescription,
        foodprice,
        foodcategorie: foodcategory,
        foodimage,
      });
      alert('Food item updated successfully!');
      navigate('/foodlist'); 
    } catch (err) {
      console.error('Failed to update food item:', err);
      alert('Failed to update food item.');
    }
  };

  if (loading) {
    return <div className="loading-message">Loading food item...</div>;
  }

  return (
    <>
      <Navbar />
      <div className="add-food-container">
        <h2>Edit Food Item</h2>
        <form onSubmit={handleSubmit} className="add-food-form">
          <label>Name:</label>
          <input
            type="text"
            value={foodname}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <br />
          <label>Description:</label>
          <textarea
            value={fooddescription}
            onChange={(e) => setDescription(e.target.value)}
          />
          <br />
          <label>Price:</label>
          <input
            type="text"
            value={foodprice}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <br />
          <label>Category:</label>
          <input
            type="text"
            value={foodcategory}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
          <br />
          <label>Image URL:</label>
          <input
            type="text"
            value={foodimage}
            onChange={(e) => setImage(e.target.value)}
          />
          <br />
          <button type="submit">Update Food</button>
        </form>
      </div>
    </>
  );
}

export default EditFood;