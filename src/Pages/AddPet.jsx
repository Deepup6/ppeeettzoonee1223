import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Api";

const AddPet = () => {
  const [form, setForm] = useState({
    name: "",
    species: "",
    breed: "",
    age: "",
    price: "",
    description: "",
    image: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/pets", form);
      alert("Pet added successfully!");
      navigate("/pets");
    } catch (err) {
      alert("Error adding pet");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add a Pet</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} /><br />
        <input placeholder="Species" onChange={(e) => setForm({ ...form, species: e.target.value })} /><br />
        <input placeholder="Breed" onChange={(e) => setForm({ ...form, breed: e.target.value })} /><br />
        <input placeholder="Age" onChange={(e) => setForm({ ...form, age: e.target.value })} /><br />
        <input placeholder="Price" onChange={(e) => setForm({ ...form, price: e.target.value })} /><br />
        <input placeholder="Image URL" onChange={(e) => setForm({ ...form, image: e.target.value })} /><br />
        <textarea placeholder="Description" onChange={(e) => setForm({ ...form, description: e.target.value })}></textarea><br />
        <button type="submit">Add Pet</button>
      </form>
    </div>
  );
};

export default AddPet;
