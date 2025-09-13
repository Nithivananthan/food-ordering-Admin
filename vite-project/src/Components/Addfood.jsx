import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function AddFood() {
  const [foodname, setName] = useState("");
  const [fooddescription, setDescription] = useState("");
  const [foodprice, setPrice] = useState("");
  const [foodcategory, setCategory] = useState("");
  const [foodimage, setImage] = useState("");
  const navigate = useNavigate();
const handleSubmit = async (e) => {
  e.preventDefault();
  try {

    await axios.post("/api/foodinformation", {
      foodname: foodname,
      fooddescription: fooddescription, 
      foodprice: foodprice,
      foodcategorie: foodcategory,
      foodimage: foodimage,
    });
    alert("Food item added successfully!");
    navigate("/dashboard");
  } catch (err) {
    console.error(err);
    alert("Failed to add food item.");
  }
};

  return (
    <>
      <Navbar />
      <div className="add-food-container">
        <h2>Add New Food Item</h2>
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
          <button type="submit">Add Food</button>
        </form>
      </div>
    </>
  );
}

export default AddFood;
