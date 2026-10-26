import React, { useEffect, useRef, useState } from "react";
import './Navbar.css'
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import flute from '../../assets/flute.mp3';
import { Volume2, VolumeX } from "lucide-react";

const Navbar = () => {

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const audioRef = useRef(null)
  const location = useLocation();
  const navigate = useNavigate();

  // Har route change par check karo user logged in hai ya nahi
  useEffect(() => {
    const controller = new AbortController();

    async function checkAuth() {
      try {
        const response = await fetch("http://localhost:3000/api/auth/me", {
          signal: controller.signal,
          credentials: "include",
        });
        setIsLogin(response.ok);
      } catch (error) {
        if (error.name === "AbortError") return;
        setIsLogin(false);
      }
      setAuthChecked(true);
    }

    checkAuth();

    return () => controller.abort();
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP ERROR ${response.status}`);
      }

      setIsLogin(false);
      toast.success("Logout successful!");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error("Failed to Logout");
    }
  };

  const handleFlute = async () => {
    try {
      if(isPlaying){
        audioRef.current.pause()
        setIsPlaying(false)
      } else{
        audioRef.current.play()
        setIsPlaying(true)
      }
    } catch (error) {
      console.error("Audio play failed:", error);
    }
  }

  return (
    <div className="navbar">

      <div>
        <audio src={flute} autoPlay loop ref={audioRef}></audio>
        <button className="audio" onClick={handleFlute}>
          {isPlaying ? <Volume2 size={22} /> : <VolumeX size={22}/>}
        </button>
      </div>

      <div className="nav-links">
        <NavLink className='links' to="/">Home</NavLink>
        <NavLink className='links' to="/add-tasks">Add Tasks</NavLink>
        <NavLink className='links' to="/view-tasks">View Tasks</NavLink>
      </div>

      <div className="auth-links">
        {authChecked && (
          isLogin ? (
            <button className="logout" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <NavLink className="login" to="/login">Login</NavLink>
              <NavLink className="signup" to="/signup">SignUp</NavLink>
            </>
          )
        )}
      </div>
    </div>
  );
};

export default Navbar;