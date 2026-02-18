import React from "react";
import { Form, Input, Button, message, Card } from "antd";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  // Handle Form Submission
  const onFinishHandler = async (values) => {
    try {
      const res = await axios.post("/api/v1/user/login", values);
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
    // 1. MAIN CONTAINER: Centers everything on the screen
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100vh", 
      backgroundColor: "#ececec" // Professional Light Gray Background
    }}>
      
      {/* 2. CARD: The White Box with Shadow */}
      <Card 
        title={<h3 style={{ textAlign: "center" }}>Login</h3>} 
        bordered={false} 
        style={{ width: 400, boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }}
      >
        <Form layout="vertical" onFinish={onFinishHandler}>
          
          <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Please enter your email' }]}>
            <Input type="email" placeholder="Enter your email" />
          </Form.Item>
          
          <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Please enter your password' }]}>
            <Input type="password" placeholder="Enter your password" />
          </Form.Item>
          
          <Button type="primary" htmlType="submit" block style={{ marginBlockStart: "10px" }}>
            Login
          </Button>

          <div style={{ textAlign: "center", margin: "15px 0 0 0" }}>
            <Link to="/register" style={{ color: "#1890ff" }}>
              Not a user? Register here
            </Link>
          </div>

        </Form>
      </Card>
    </div>
  );
};

export default Login;