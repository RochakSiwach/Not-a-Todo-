import React from "react";
import './Navbar.css'
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar">
      
      <div className="nav-links">
        <NavLink className='links' to="/">Home</NavLink>
        <NavLink className='links' to="/add-tasks">Add Tasks</NavLink>
        <NavLink className='links' to="/view-tasks">View Tasks</NavLink>
      </div>

      <div className="auth-links">
        {/* <NavLink className="login" to="/login">Login</NavLink> */}
        {/* <NavLink className="signup" to="/signup">SignUp</NavLink> */}
      </div>
    </div>
  );
};

export default Navbar;
