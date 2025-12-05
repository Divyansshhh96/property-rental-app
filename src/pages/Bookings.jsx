import React from "react";

export default function Bookings() {
  const b = JSON.parse(localStorage.getItem("bookings")) || [];

  return (
    <div className="page-container">
      <h2>Your Bookings</h2>
      {b.length === 0 && <p className="small-muted">No bookings yet.</p>}
      {b.map((x) => (
        <div key={x.bookingId} style={{ marginBottom: 12 }}>
          <strong>{x.title}</strong> — <span className="small-muted">{x.location}</span>
        </div>
      ))}
    </div>
  );
}
