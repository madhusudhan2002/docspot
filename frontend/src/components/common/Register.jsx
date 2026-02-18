import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { message } from "antd";

const Register = () => {
  const navigate = useNavigate();
  const [formDetails, setFormDetails] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormDetails({ ...formDetails, [e.target.name]: e.target.value });
  };

  const onFinishHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/user/register", formDetails);
      if (res.data.success) {
        message.success("Register Successfully!");
        navigate("/login");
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
        <h3>Register Form</h3>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formDetails.name}
          onChange={handleChange}
          required
        />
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
        <button className="btn btn-primary" type="submit">Register</button>
        <Link to="/login" className="ms-2">Already a user? Login here</Link>
      </form>
    </div>
  );
};

export default Register;