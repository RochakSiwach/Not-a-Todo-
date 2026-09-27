import React, { useState} from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

    const navigate = useNavigate()

    async function handleLogin(e) {
      e.preventDefault();

      try {

        const response = await fetch("http://localhost:3001/api/auth/login",{
          method : "POST",
          credentials : "include",
          headers : {
            "content-type" : "application/json"
          },
          body : JSON.stringify({
            email : email,
            password : password
          })
        })

        if(!response.ok){
          throw new Error(`http error ${response.status}`)
        }


        navigate("/")
      }catch (error) {
        console.log(error.message)
      }
    }




  return (
    <div className="login-container">
      {" "}
      <form className="login-form" action="" method="POST" onSubmit={handleLogin}>
        {" "}
        <h1>Welcome Back</h1> <p>Login to your <span className="title">Not a Todo</span> account</p>{" "}
        <div className="form-group">
          {" "}
          <label htmlFor="email">Email</label>{" "}
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email..."
            required
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />{" "}
        </div>{" "}
        <div className="form-group">
          {" "}
          <label htmlFor="password">Password</label>{" "}
          <input
            type="password"
            name="password"
            id="password"
            required
            placeholder="Enter your password..."
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />{" "}
        </div>{" "}
        <div className="form-actions">
          {" "}
          <input type="reset" value="Reset" />{" "}
          <input type="submit" value="Submit" />{" "}
        </div>{" "}
      </form>{" "}
    </div>
  );
};

export default Login;
