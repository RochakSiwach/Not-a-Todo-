import React from "react";
import Navbar from "./components/Navabar/Navbar";
import { Outlet } from "react-router-dom";
import './App.css'

const App = () => {
  return (
    <div>
      <Outlet />
      <Navbar />
    </div>
  );
};

export default App;

