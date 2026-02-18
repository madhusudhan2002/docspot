import React from "react";
import Layout from "../../components/common/Layout";
import { Form, Row, Col, Input, TimePicker, message, Select } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import moment from "moment";

const AddDoctor = () => {
  const navigate = useNavigate();

  const specializations = [
    "General Physician", "Pediatrician", "Cardiologist",
    "Dermatologist", "Neurologist", "Dentist",
    "Orthopedist", "Gynecologist", "Psychiatrist", "ENT Specialist"
  ];

  const handleFinish = async (values) => {
    try {
      const res = await axios.post(
        "/api/v1/admin/addDoctor",
        {
          ...values,
          timings: [
            // We convert the 12h selection to 24h format for the database
            // So "02:00 pm" becomes "14:00"
            moment(values.timings[0]).format("HH:mm"),
            moment(values.timings[1]).format("HH:mm"),
          ],
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      if (res.data.success) {
        message.success(res.data.message);
        navigate("/admin/doctors");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Something went wrong");
    }
  };

  return (
    <Layout>
      <h3 className="text-center m-3">Add New Doctor</h3>
      <div className="container" style={{ maxWidth: "800px" }}>
        <Form layout="vertical" onFinish={handleFinish} className="m-3 p-3 border shadow-sm bg-white">
          <div className="alert alert-info">
            <strong>Note:</strong> You must enter the email of an existing user who is currently registered in the system.
          </div>
          
          <h5 className="text-dark mb-3">Personal Details</h5>
          <Row gutter={20}>
            <Col xs={24} md={24} lg={24}>
              <Form.Item label="User Email (Must be Registered)" name="email" required rules={[{ required: true }]}>
                <Input type="email" placeholder="Enter the user's registered email" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={12}>
              <Form.Item label="First Name" name="firstName" required rules={[{ required: true }]}>
                <Input placeholder="First Name" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={12}>
              <Form.Item label="Last Name" name="lastName" required rules={[{ required: true }]}>
                <Input placeholder="Last Name" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={12}>
              <Form.Item label="Phone No" name="phone" required rules={[{ required: true }]}>
                <Input placeholder="Phone Number" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={12}>
              <Form.Item label="Address" name="address" required rules={[{ required: true }]}>
                <Input placeholder="Address" />
              </Form.Item>
            </Col>
          </Row>

          <h5 className="text-dark mt-3 mb-3">Professional Details</h5>
          <Row gutter={20}>
            <Col xs={24} md={12} lg={12}>
              <Form.Item label="Specialization" name="specialization" required rules={[{ required: true }]}>
                 <Select placeholder="Select Specialization">
                  {specializations.map((spec) => (
                    <Select.Option key={spec} value={spec}>{spec}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={12}>
              <Form.Item label="Experience (Years)" name="experience" required rules={[{ required: true }]}>
                <Input type="number" placeholder="Experience" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={12}>
              <Form.Item label="Fees Per Consultation" name="feesPerCunsaltation" required rules={[{ required: true }]}>
                <Input type="number" placeholder="Fees" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={12}>
              <Form.Item label="Timings" name="timings" required rules={[{ required: true }]}>
                {/* --- UPDATED TIME PICKER --- */}
                <TimePicker.RangePicker 
                  format="h:mm a"      // Shows "08:00 am"
                  use12Hours={true}    // Enables AM/PM selection
                  className="w-100" 
                />
              </Form.Item>
            </Col>
          </Row>

          <div className="d-flex justify-content-end">
            <button className="btn btn-primary form-btn" type="submit">Submit & Add Doctor</button>
          </div>
        </Form>
      </div>
    </Layout>
  );
};

export default AddDoctor;