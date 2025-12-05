import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handle = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const ok = users.find((u) => u.email === email && u.pass === pass);
    if (ok) {
      localStorage.setItem("logged", email);
      alert("Login Success");
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="page-container">
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
      <button className="btn btn-primary" onClick={handle}>Login</button>
    </div>
  );
}
