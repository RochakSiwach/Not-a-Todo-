import React, { useRef, useState } from "react";
import './Navbar.css'
import { NavLink } from "react-router-dom";
import flute from '../../assets/flute.mp3';
import { Volume2, VolumeX } from "lucide-react";


const Navbar = () => {

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLogin, setIsLogin] = useState(false);

  const audioRef = useRef(null)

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
        <button className="audio" onClick={handleFlute}>{isPlaying ? <Volume2 size={22} /> : <VolumeX size={22}/>}</button>
      </div>

      <div className="nav-links">
        <NavLink className='links' to="/">Home</NavLink>
        <NavLink className='links' to="/add-tasks">Add Tasks</NavLink>
        <NavLink className='links' to="/view-tasks">View Tasks</NavLink>
      </div>

      <div className="auth-links">

        

        <NavLink className="login" to="/login">Login</NavLink>
        <NavLink className="signup" to="/signup">SignUp</NavLink>
      </div>
    </div>
  );
};

export default Navbar;
