import React, { useState } from "react";
import "./SignUp.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const SignUp = () => {

  const [username,  setUserName] = useState("")
  const [email,  setEmail] = useState("")
  const [password,  setPassword] = useState("")  
  const [confirmPassword,  setConfirmPassword] = useState("")
  const [gender, setGender] = useState("")

  const navigate = useNavigate()

    
    async function handleSignup(e) {
        e.preventDefault();
      try {
        
        const response = await fetch("http://localhost:3001/api/auth/register",{
          method : "POST",
          headers : {
            "Content-Type" : "application/json"
          },
          body : JSON.stringify({
            username : username,
            email : email,
            password : password,
            confirmPassword : confirmPassword,
            gender : gender
          })
        })

        if(!response.ok){
          throw new Error(`http error ${response.status}`)
        }
         
       navigate('/login')
       toast.success("Accout created Successfully")

      } catch (error) {
        toast.error("Failed to Signup")
      }

    }


  return (
    <div className="signup-container">

      <form className="signup-form" action="" method="post" onSubmit={handleSignup} >

        <h1>Create Account</h1>
        <p>Join <span className="title">Not a Todo</span> and organize your tasks</p>


        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            name="username"
            id="username"
            placeholder="Enter your username..."
            value={username}
            onChange={(e)=>{setUserName(e.target.value)}}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email..."
            value={email}
            onChange={(e)=>{setEmail(e.target.value)}}
            required

          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Create a password..."
            value={password}
            onChange={(e)=>{setPassword(e.target.value)}}
            required

          />
        </div>

        <div className="form-group">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            type="password"
            name="confirm-password"
            id="confirm-password"
            placeholder="Confirm password..."
            value={confirmPassword}
            onChange={(e)=>{setConfirmPassword(e.target.value)}}
            required

          />
        </div>

        <div className="form-group">
          <label htmlFor="gender">Gender</label>

          <select name="gender" id="gender" required defaultValue="" value={gender} onChange={(e)=>{setGender(e.target.value)}}>
            <option value="" disabled>
              Select your gender
            </option>

            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-actions">
          <input type="reset" value="Reset" />
          <input type="submit" value="Create Account" />
        </div>

      </form>

    </div>
  );
};

export default SignUp;

