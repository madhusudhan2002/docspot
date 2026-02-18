import React from "react";
import Layout from "../components/common/Layout";
import { useParams } from "react-router-dom"; 
import { Row, Col, Card } from "antd";
import "../styles/LayoutStyles.css";

const CategoryDoctors = () => {
  const { category } = useParams();

  // MOCK DATA - Ensure "status" matches the Category Name exactly!
  const doctors = [
    {
      id: 1,
      name: "Dr. Abhinaya",
      status: "General Physician", 
      experience: "8 Years",
      fees: "₹500",
      rating: 4.8,
      patients: "1.08K",
    },
    {
      id: 2,
      name: "Dr. Bhargavi",
      status: "Cardiologist", // <--- Matches "Cardiologist"
      experience: "7 Years",
      fees: "₹800",
      rating: 4.8,
      patients: "2.5K",
    },
    {
      id: 3,
      name: "Dr. Kiran Shakia",
      status: "Neurologist",
      experience: "5 Years",
      fees: "₹600",
      rating: 4.7,
      patients: "900+",
    },
    {
      id: 4,
      name: "Dr. Sumanth",
      status: "Dermatologist",
      experience: "4 Years",
      fees: "₹400",
      rating: 4.7,
      patients: "1.2K",
    },
  ];

  // Filter Logic
  const filteredDoctors = doctors.filter(
    (doctor) => doctor.status.toLowerCase() === category.toLowerCase()
  );

  return (
    <Layout>
      <div className="mt-3 mb-3">
        <h3 className="text-center">Best {category}s</h3>
      </div>

      <Row gutter={20}>
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <Col span={8} xs={24} sm={24} lg={8} key={doctor.id}>
              <Card hoverable className="doctor-card p-2">
                <div className="doctor-header">
                  <div>
                    <div className="doctor-name">{doctor.name}</div>
                    <div className="doctor-spec">{doctor.status}</div>
                  </div>
                  <div style={{background: "#e6f7ff", padding: "10px", borderRadius: "50%"}}>
                    <i className="fa-solid fa-user-md" style={{ color: "#04befe", fontSize: "1.5rem" }}></i>
                  </div>
                </div>
                <div className="stat-row">
                   <div>
                      <small className="text-muted">Experience</small>
                      <div style={{fontWeight: 'bold'}}>{doctor.experience}</div>
                   </div>
                   <div>
                      <small className="text-muted">Fees</small>
                      <div style={{fontWeight: 'bold'}}>{doctor.fees}</div>
                   </div>
                </div>
              </Card>
            </Col>
          ))
        ) : (
          <div className="text-center mt-5 w-100">
            <h4>No Doctors Found for {category}</h4>
          </div>
        )}
      </Row>
    </Layout>
  );
};

export default CategoryDoctors;