import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

function FoodList() {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchFoods();
    }, []);

    const fetchFoods = async () => {
        try {
            const res = await axios.get('/api/foodinformation');
            setFoods(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch food data:', err);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this food item?");
        if (confirmDelete) {
            try {
                await axios.delete(`/api/foodinformation/${id}`);
                alert('Food item deleted successfully!');
                fetchFoods(); 
            } catch (err) {
                console.error('Failed to delete food item:', err);
                alert('Failed to delete food item.');
            }
        }
    };

    if (loading) {
        return <div className="loading-message">Loading food items...</div>;
    }

    return (
        <>
           <Navbar />
        <div className="food-list-page-container">
         
            <h2>Food Items Management</h2>
            {foods.length === 0 ? (
                <p className="no-items-message">No food items available.</p>
            ) : (
                <div className="food-cards-grid">
                    {foods.map(food => (
                        <div className="food-card" key={food._id}>
                            <img src={food.foodimage} alt={food.foodname} className="food-image" />
                            <div className="food-details">
                                <h3>{food.foodname}</h3>
                                <p className="food-price">{food.foodprice}</p>
                                <p className="food-description">{food.fooddescription}</p>
                                <p className="food-category">Category: {food.foodcategorie}</p>
                            </div>
                            <div className="food-actions">
                                <button onClick={() => navigate(`/food/edit/${food._id}`)} className="edit-btn">Edit</button>
                                <button onClick={() => handleDelete(food._id)} className="delete-btn">Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
        </>
    );
}

export default FoodList;