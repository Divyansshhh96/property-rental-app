import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const list = JSON.parse(localStorage.getItem("properties")) || [];
  const p = list.find((x) => String(x.id) === String(id));

  const book = () => {
    if (!p) { alert("Property not found"); return; }
    const b = JSON.parse(localStorage.getItem("bookings")) || [];
    b.push({ ...p, bookingId: Date.now() });
    localStorage.setItem("bookings", JSON.stringify(b));
    alert("Booked Successfully");
    navigate("/bookings");
  };

  if (!p) return <h2 className="page-container">Not found</h2>;

  return (
    <div className="page-container">
      <h2>{p.title}</h2>
      <img src={p.image} alt={p.title} style={{ width: "100%", borderRadius: 12, marginBottom: 12 }} />
      <p className="small-muted">{p.location}</p>
      <p>Rs {p.price}</p>
      <button className="btn btn-primary" onClick={book}>Book Now</button>
    </div>
  );
}
