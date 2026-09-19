import React from "react";
import "./Login.css";
const Login = () => {
  return (
    <div className="login-container">
      {" "}
      <form className="login-form" action="">
        {" "}
        <h1>Welcome Back</h1> <p>Login to your Not a Todo account</p>{" "}
        <div className="form-group">
          {" "}
          <label htmlFor="email">Email</label>{" "}
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email..."
          />{" "}
        </div>{" "}
        <div className="form-group">
          {" "}
          <label htmlFor="password">Password</label>{" "}
          <input
            type="password"
            name="password"
            id="password"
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
