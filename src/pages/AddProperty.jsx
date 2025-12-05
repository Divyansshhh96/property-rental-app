import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProperty() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const navigate = useNavigate();

  const save = () => {
    if (!title || !location || !price) {
      alert("Please fill title, location and price.");
      return;
    }
    const p = JSON.parse(localStorage.getItem("properties")) || [];
    const newProp = { id: Date.now(), title, location, price, image };
    p.push(newProp);
    localStorage.setItem("properties", JSON.stringify(p));
    alert("Saved");
    navigate("/");
  };

  return (
    <div className="page-container">
      <h2>Add Property</h2>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
      <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
      <input placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} />
      <button className="btn btn-primary" onClick={save}>Add Property</button>
    </div>
  );
}
