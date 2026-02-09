import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function Navbar() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setEmail(decoded.email); 
      } catch (error) {
        handleLogout();
      }
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav style={{ 
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1rem", 
      background: "#333", 
      color: "#fff" 
    }}>
      <div>
        <Link to="/" style={{ margin: "0 1rem", color: "#fff" }}>Products</Link>
        <Link to="/search" style={{ margin: "0 1rem", color: "#fff" }}>Search</Link>
        <Link to="/cart" style={{ margin: "0 1rem", color: "#fff" }}>Cart</Link>
      </div>

      <div style={{ display: "flex", alignItems: "center" }}>
        {email && <span style={{ marginRight: "1rem" }}>Logged in as: {email}</span>}
        <button onClick={handleLogout} style={{ padding: "0.3rem 0.6rem" }}>Logout</button>
      </div>
    </nav>
  );
}
