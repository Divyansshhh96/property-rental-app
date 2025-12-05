import React from "react";
import { Link } from "react-router-dom";

export default function PropertyCard({ p }) {
  return (
    <div className="property-card">
      <img src={p.image} alt={p.title} />

      <h3>{p.title}</h3>
      <p>{p.location}</p>
      <p>Rs {p.price}/night</p>

      <Link to={`/property/${p.id}`} className="btn">
        View Details
      </Link>
    </div>
  );
}
