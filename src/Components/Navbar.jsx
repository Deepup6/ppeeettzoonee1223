import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#ffcc66" }}>
      <Link to="/" style={{ margin: "10px" }}>Home</Link>
      <Link to="/pets" style={{ margin: "10px" }}>Pets</Link>
      {token ? (
        <>
          <Link to="/add-pet" style={{ margin: "10px" }}>Add Pet</Link>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ margin: "10px" }}>Login</Link>
          <Link to="/register" style={{ margin: "10px" }}>Register</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
