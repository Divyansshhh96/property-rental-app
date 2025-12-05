import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const save = () => {
    const u = JSON.parse(localStorage.getItem("users")) || [];
    u.push({ email, pass });
    localStorage.setItem("users", JSON.stringify(u));
    alert("Account created");
    navigate("/login");
  };

  return (
    <div className="page-container">
      <h2>Signup</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
      <button className="btn btn-primary" onClick={save}>Create account</button>
    </div>
  );
}
