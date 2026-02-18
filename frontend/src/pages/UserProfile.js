import React, { useState } from "react";
import Layout from "../components/common/Layout";
import { useSelector, useDispatch } from "react-redux";
import { Card, Avatar, Button, Form, Input, message, Spin, Tag, Row, Col } from "antd";
// FIXED: Removed 'CloseOutlined' from imports below
import { UserOutlined, EditOutlined, SaveOutlined, MailOutlined, PhoneOutlined, HomeOutlined } from "@ant-design/icons";
import axios from "axios";
import { showLoading, hideLoading } from "../redux/features/alertSlice";
import { setUser } from "../redux/features/userSlice";

const UserProfile = () => {
  const { user } = useSelector((state) => state.user);
  const [isEditing, setIsEditing] = useState(false);
  const dispatch = useDispatch();

  // Handle Update
  const handleFinish = async (values) => {
    try {
      dispatch(showLoading());
      const res = await axios.post(
        "/api/v1/user/update-profile",
        { ...values, userId: user._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      dispatch(hideLoading());
      if (res.data.success) {
        message.success("Profile Updated Successfully");
        dispatch(setUser(res.data.data)); // Update Redux with new data
        setIsEditing(false);
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
      message.error("Something went wrong");
    }
  };

  // Loading State
  if (!user) {
    return (
      <Layout>
        <div className="d-flex justify-content-center align-items-center" style={{ blockSize: "80vh" }}>
            <Spin size="large" tip="Loading Profile..." />
          </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mt-4 mb-4">
        <Row justify="center">
          <Col xs={24} sm={20} md={16} lg={12}>
            <Card
              className="shadow-sm"
              style={{ borderRadius: "12px", border: "1px solid #f0f0f0" }}
              title={
                <div className="d-flex justify-content-between align-items-center">
                  <span style={{ fontSize: "1.2rem", fontWeight: "600" }}>
                    {user.isAdmin ? "Admin Profile" : "My Profile"}
                  </span>
                  <div>
                    {user.isAdmin && <Tag color="red">ADMIN</Tag>}
                    {user.isDoctor && <Tag color="green">DOCTOR</Tag>}
                    {!user.isAdmin && !user.isDoctor && <Tag color="blue">USER</Tag>}
                  </div>
                </div>
              }
            >
              <div className="text-center mb-4">
                <Avatar 
                  size={100} 
                  icon={<UserOutlined />} 
                  style={{ backgroundColor: user.isAdmin ? "#f5222d" : "#1890ff", marginBlockEnd: "15px" }} 
                >
                    {user.name ? user.name[0].toUpperCase() : "U"}
                </Avatar>
                
                {!isEditing && (
                    <>
                        <h3 className="mb-0">{user.name}</h3>
                        <p className="text-muted">{user.email}</p>
                    </>
                )}
              </div>

              {/* --- FORM SECTION --- */}
              <Form
                layout="vertical"
                initialValues={{
                  name: user.name,
                  email: user.email,
                  phone: user.phone,
                  address: user.address,
                }}
                onFinish={handleFinish}
              >
                {isEditing ? (
                  // --- EDIT MODE ---
                  <>
                    <Form.Item label="Name" name="name" rules={[{ required: true, message: "Name is required" }]}>
                      <Input prefix={<UserOutlined />} placeholder="Enter your name" />
                    </Form.Item>

                    <Form.Item label="Phone" name="phone">
                      <Input prefix={<PhoneOutlined />} placeholder="Enter phone number" />
                    </Form.Item>
                    
                    <Form.Item label="Address" name="address">
                      <Input.TextArea rows={3} placeholder="Enter your address" />
                    </Form.Item>

                     <div className="d-flex justify-content-end gap-2 mt-4">
                      <Button onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                      <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                        Save Changes
                      </Button>
                    </div>
                  </>
                ) : (
                  // --- VIEW MODE ---
                  <div className="px-3">
                    <div className="mb-3">
                       <strong className="d-block text-muted"><MailOutlined /> Email</strong><br></br>
                       <span style={{ fontSize: "16px" }}>{user.email}</span>
                    </div>
                    <hr style={{opacity: 0.1}}/>
                    <div className="mb-3">
                       <strong className="d-block text-muted"><PhoneOutlined /> Phone</strong><br></br>
                       <span style={{ fontSize: "16px" }}>{user.phone || "Not Provided"}</span>
                    </div>
                    <hr style={{opacity: 0.1}}/>
                    <div className="mb-3">
                       <strong className="d-block text-muted"><HomeOutlined /> Address</strong><br>
                       </br>
                       <span style={{ fontSize: "16px" }}>{user.address || "Not Provided"}</span>
                    </div>

                     <div className="text-center mt-4">
                      <Button type="primary" icon={<EditOutlined />} onClick={() => setIsEditing(true)} block style={{blocksize: "40px"}}>
                        Edit Details
                      </Button>
                    </div>
                  </div>
                )}
              </Form>
            </Card>
          </Col>
        </Row>
      </div>
    </Layout>
  );
};

export default UserProfile;