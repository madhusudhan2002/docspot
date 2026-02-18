import React from "react";
import { Form, Input, Button, message, Card } from "antd";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const onFinishHandler = async (values) => {
    try {
      const res = await axios.post("/api/v1/user/register", values);
      if (res.data.success) {
        message.success("Register Successfully!");
        navigate("/login");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Something Went Wrong");
    }
  };

  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100vh", 
      backgroundColor: "#ececec" 
    }}>
      <Card 
        title={<h3 style={{ textAlign: "center" }}>Register</h3>} 
        bordered={false} 
        style={{ width: 400, boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }}
      >
        <Form layout="vertical" onFinish={onFinishHandler}>
          
          <Form.Item label="Name" name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
            <Input type="text" placeholder="Enter your name" />
          </Form.Item>

          <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Please enter your email' }]}>
            <Input type="email" placeholder="Enter your email" />
          </Form.Item>
          
          <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Please enter your password' }]}>
            <Input type="password" placeholder="Enter your password" />
          </Form.Item>
          
          <Button type="primary" htmlType="submit" block style={{ marginTop: "10px" }}>
            Register
          </Button>

          <div style={{ textAlign: "center", marginTop: "15px" }}>
            <Link to="/login" style={{ color: "#1890ff" }}>
              Already a user? Login here
            </Link>
          </div>

        </Form>
      </Card>
    </div>
  );
};

export default Register;