import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/common/Layout";
import { Row, Col, Card } from "antd";
import { useNavigate } from "react-router-dom"; 

const BookingList = () => {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  // Fetch all approved doctors
  const getDoctors = async () => {
    try {
      const res = await axios.get(
        "/api/v1/user/getAllDoctors",
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      if (res.data.success) {
        setDoctors(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  return (
    <Layout>
      <h2 className="text-center m-3">Available Doctors for Booking</h2>
      <Row gutter={20}>
        {doctors && doctors.length > 0 ? (
          doctors.map((doctor) => (
            <Col span={8} xs={24} sm={24} lg={8} key={doctor._id}>
              <Card 
                hoverable 
                className="p-2 m-2"
                title={`Dr. ${doctor.firstName} ${doctor.lastName}`}
                extra={<i className="fa-solid fa-user-doctor"></i>}
                style={{ cursor: "pointer", border: "1px solid #e0e0e0" }}
                onClick={() => navigate(`/book-appointment/${doctor._id}`)} // <--- Navigate to Booking Page
              >
                <p><b>Specialization:</b> {doctor.specialization}</p>
                <p><b>Experience:</b> {doctor.experience} Years</p>
                <p><b>Fees:</b> ₹{doctor.feesPerCunsaltation}</p>
                <p><b>Timings:</b> {doctor.timings[0]} - {doctor.timings[1]}</p>
                
                <button 
                  className="btn btn-primary w-100 mt-2"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent card click
                    navigate(`/book-appointment/${doctor._id}`);
                  }}
                >
                  Book Appointment
                </button>
              </Card>
            </Col>
          ))
        ) : (
          <h5 className="text-center w-100 mt-5">No Doctors Available at the moment.</h5>
        )}
      </Row>
    </Layout>
  );
};

export default BookingList;