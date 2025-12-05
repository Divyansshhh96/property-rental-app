import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/add-property">Add Property</Link>
      <Link to="/bookings">Bookings</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}
