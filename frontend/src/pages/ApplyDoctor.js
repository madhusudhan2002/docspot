import React from "react";
import Layout from "../components/common/Layout";
import { Col, Form, Input, Row, message, Button, Select, Checkbox } from "antd"; // 1. Added Checkbox, Removed TimePicker
import { useNavigate } from "react-router-dom";
import axios from "axios";
// moment is no longer needed

const { Option } = Select;

const ApplyDoctor = () => {
  const navigate = useNavigate();

  // --- HANDLE FORM SUBMISSION ---
  const handleFinish = async (values) => {
    try {
      // Logic Simplified: No need to format times using moment anymore.
      // values.timings will be an array like ["Morning Shift", "Afternoon Shift"]
      // The backend can save this array directly.

      const res = await axios.post(
        "/api/v1/user/apply-doctor",
        { ...values }, // Send values directly
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        message.success(res.data.message);
        navigate("/");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Something Went Wrong");
    }
  };

  // 2. Define your Shift Options here
  const shiftOptions = [
    { label: "Morning Shift (09:00 AM - 01:00 PM)", value: "Morning Shift" },
    { label: "Afternoon Shift (02:00 PM - 06:00 PM)", value: "Afternoon Shift" },
    { label: "Night Shift (07:00 PM - 10:00 PM)", value: "Night Shift" },
  ];

  return (
    <Layout>
      <h1 className="text-center">Apply Doctor</h1>
      <Form layout="vertical" onFinish={handleFinish} className="m-3">
        
        {/* PERSONAL DETAILS */}
        <h4 className="">Personal Details : </h4>
        <Row gutter={20}>
          <Col xs={24} md={24} lg={8}>
            <Form.Item label="First Name" name="firstName" required rules={[{ required: true }]}>
              <Input type="text" placeholder="your first name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={8}>
            <Form.Item label="Last Name" name="lastName" required rules={[{ required: true }]}>
              <Input type="text" placeholder="your last name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={8}>
            <Form.Item label="Phone No" name="phone" required rules={[{ required: true }]}>
              <Input type="text" placeholder="your contact no" />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={8}>
            <Form.Item label="Email" name="email" required rules={[{ required: true }]}>
              <Input type="email" placeholder="your email address" />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={8}>
            <Form.Item label="Website" name="website">
              <Input type="text" placeholder="your website" />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={8}>
            <Form.Item label="Address" name="address" required rules={[{ required: true }]}>
              <Input type="text" placeholder="your address" />
            </Form.Item>
          </Col>
        </Row>

        {/* PROFESSIONAL DETAILS */}
        <h4 className="">Professional Details :</h4>
        <Row gutter={20}>
          
          {/* SPECIALIZATION */}
          <Col xs={24} md={24} lg={8}>
            <Form.Item 
                label="Specialization" 
                name="specialization" 
                required 
                rules={[{ required: true, message: "Please select specialization" }]}
            >
              <Select placeholder="Select Specialization">
                <Option value="General Physician">General Physician</Option>
                <Option value="Pediatrician">Pediatrician</Option>
                <Option value="Cardiologist">Cardiologist</Option>
                <Option value="Dermatologist">Dermatologist</Option>
                <Option value="Neurologist">Neurologist</Option>
                <Option value="Dentist">Dentist</Option>
                <Option value="Orthopedist">Orthopedist</Option>
                <Option value="Gynecologist">Gynecologist</Option>
                <Option value="Psychiatrist">Psychiatrist</Option>
                <Option value="ENT Specialist">ENT Specialist</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* EXPERIENCE */}
          <Col xs={24} md={24} lg={8}>
            <Form.Item 
                label="Experience" 
                name="experience" 
                required 
                rules={[{ required: true, message: "Select experience" }]}
            >
              <Select placeholder="Select Experience">
                <Option value="1 Year">1 Year</Option>
                <Option value="2 Years">2 Years</Option>
                <Option value="3 Years">3 Years</Option>
                <Option value="4 Years">4 Years</Option>
                <Option value="5+ Years">5+ Years</Option>
                <Option value="10+ Years">10+ Years</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* FEES */}
          <Col xs={24} md={24} lg={8}>
            <Form.Item label="Fees Per Consultation" name="feesPerCunsaltation" required rules={[{ required: true }]}>
              <Input type="number" placeholder="your fees" />
            </Form.Item>
          </Col>
          
          {/* 3. REPLACED TIMEPICKER WITH CHECKBOX GROUP */}
          <Col xs={24} md={24} lg={24}>
            <Form.Item 
              label="Available Timings / Shifts" 
              name="timings" 
              required 
              rules={[{ required: true, message: "Please select at least one shift" }]}
            >
              <Checkbox.Group options={shiftOptions} />
            </Form.Item>
          </Col>
          
          <Col xs={24} md={24} lg={8}></Col>
          <Col xs={24} md={24} lg={8}>
            <div className="d-flex justify-content-end">
                <Button type="primary" htmlType="submit" className="form-btn">
                  Submit Application
                </Button>
            </div>
          </Col>
        </Row>
      </Form>
    </Layout>
  );
};

export default ApplyDoctor;