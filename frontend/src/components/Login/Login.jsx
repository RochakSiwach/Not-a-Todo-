import React, { useEffect } from "react";
import "./Login.css";
const Login = () => {

  // useEffect(()=>{

  //   async function handleLogin() {
        
  //     const controller = new AbortController()

  //     try {

  //       const response = await fetch("",{
  //         signal : controller.signal
  //       })

  //       if(!response.ok){
  //         throw new Error(`http error ${response.status}`)
  //       }

  //       const data = await response.json()

  //     }catch (error) {
  //       console.log(error.message)
  //     }
  //   }
  //   handleLogin()

  //   return()=>{
  //     controller.abort()
  //   }

  // },[])

  return (
    <div className="login-container">
      {" "}
      <form className="login-form" action="" method="GET">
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
