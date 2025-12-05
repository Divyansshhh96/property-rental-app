import React, { useState, useEffect } from "react";
import PropertyCard from "../components/PropertyCard.jsx";

export default function Home() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("properties");
    setList(stored ? JSON.parse(stored) : []);
  }, []);

  return (
    <div className="page-container">
      <h2>Available stays</h2>
      <div className="property-list">
        {list.map((p) => (
          <PropertyCard key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}
