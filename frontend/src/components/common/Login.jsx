import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { message } from "antd"; // Install antd: npm i antd

const Login = () => {
  const navigate = useNavigate();
  const [formDetails, setFormDetails] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormDetails({ ...formDetails, [e.target.name]: e.target.value });
  };

  const onFinishHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/user/login", formDetails);
      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        message.success("Login Successfully");
        navigate("/");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Something went wrong");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={onFinishHandler} className="register-form">
        <h3>Login Form</h3>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formDetails.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formDetails.password}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary" type="submit">Login</button>
        <Link to="/register" className="ms-2">Not a user? Register here</Link>
      </form>
    </div>
  );
};

export default Login;