import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/common/Layout";
import { Row, Col, Card } from "antd";
import { useNavigate } from "react-router-dom"; 
import "../styles/LayoutStyles.css"; 

const HomePage = () => {
  const navigate = useNavigate();

  // --- STATE ---
  const [doctors, setDoctors] = useState([]); // This will hold REAL doctors
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllDoctors, setShowAllDoctors] = useState(false); 

  // --- 1. FETCH REAL DOCTORS FROM DB ---
  const getDoctorData = async () => {
    try {
      const res = await axios.get(
        "/api/v1/user/getAllDoctors",
        {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") },
        }
      );
      if (res.data.success) {
        setDoctors(res.data.data); // Save real doctors to state
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDoctorData();
  }, []);

  // --- STATIC CATEGORIES (Keep these) ---
  const categories = [
    { name: "General Physician", icon: "fa-solid fa-stethoscope" },
    { name: "Pediatrician", icon: "fa-solid fa-baby" },
    { name: "Cardiologist", icon: "fa-solid fa-heart-pulse" },
    { name: "Dermatologist", icon: "fa-solid fa-hand-dots" },
    { name: "Neurologist", icon: "fa-solid fa-brain" },
    { name: "Dentist", icon: "fa-solid fa-tooth" },
    { name: "Orthopedist", icon: "fa-solid fa-bone" },
    { name: "Gynecologist", icon: "fa-solid fa-person-pregnant" },
    { name: "Psychiatrist", icon: "fa-solid fa-head-side-virus" },
    { name: "ENT Specialist", icon: "fa-solid fa-ear-listen" },
  ];

  // Logic to show limited or all items
  const categoriesToDisplay = showAllCategories ? categories : categories.slice(0, 4);
  const doctorsToDisplay = showAllDoctors ? doctors : doctors.slice(0, 3);

  return (
    <Layout>
      {/* SECTION 1: HERO BANNER (Static Design) */}
      <div className="hero-container">
        <div className="hero-text">
          <h1>Looking For Your Desire <br/> Specialist Doctor?</h1><br></br>
          <p>Dr. Madhusudhan Reddy <br/> Medicine & Heart Specialist <br/>Experience : 12+ Years<br></br></p>
        </div>
        <div className="hero-img">
           <img src={require("../images/Madhusudhan Reddy.png")} alt="Dr. Madhusudhan Reddy" style={{ width: '150px', height: '150px', borderRadius: '50%' }} />
        </div>
      </div>

      {/* SECTION 2: CATEGORIES */}
      <div className="d-flex justify-content-between align-items-center mt-4">
        <h3 style={{fontWeight: 'bold'}}>Categories</h3>
        <button 
          onClick={() => setShowAllCategories(!showAllCategories)}
          style={{textDecoration: 'none', color: '#04dffc', background: 'none', border: 'none', cursor: 'pointer', padding: 0}}
        >
          {showAllCategories ? "See Less" : "See All"}
        </button>
      </div>
      
      <Row gutter={20} className="mt-3">
        {categoriesToDisplay.map((cat) => (
          <Col span={6} xs={12} sm={12} lg={6} key={cat.name}>
            <div 
              className="category-card" 
              onClick={() => navigate(`/category/${cat.name}`)}
              style={{cursor: 'pointer'}} 
            >
              <i className={cat.icon}></i>
              <h6>{cat.name}</h6>
            </div>
          </Col>
        ))}
      </Row>

      {/* SECTION 3: AVAILABLE DOCTORS (REAL DB DATA) */}
      <div className="d-flex justify-content-between align-items-center mt-4">
        <h4 style={{fontWeight: 'bold'}}>Available Doctor</h4>
        <button 
          onClick={() => setShowAllDoctors(!showAllDoctors)}
          style={{textDecoration: 'none', color: '#04befe', background: 'none', border: 'none', cursor: 'pointer', padding: 0}}
        >
          {showAllDoctors ? "See Less" : "See All"}
        </button>
      </div>

      <Row gutter={20} className="mt-3">
        {/* CHECK IF DOCTORS EXIST */}
        {doctorsToDisplay && doctorsToDisplay.length > 0 ? (
          doctorsToDisplay.map((doctor) => (
            <Col span={8} xs={24} sm={24} lg={8} key={doctor._id}>
              
              {/* REAL DOCTOR CARD */}
              <Card 
                hoverable 
                className="doctor-card p-2"
                onClick={() => navigate(`/book-appointment/${doctor._id}`)} 
                style={{cursor: "pointer"}}
              >
                <div className="doctor-header">
                  <div>
                    {/* Real Name from DB */}
                    <div className="doctor-name">Dr. {doctor.firstName} {doctor.lastName}</div>
                    <div className="doctor-spec">{doctor.specialization}</div>
                  </div>
                  <div style={{background: '#e6f7ff', padding: '10px', borderRadius: '50%'}}>
                     <i className="fa-solid fa-user-md" style={{color: '#04befe', fontSize: '1.5rem'}}></i>
                  </div>
                </div>
                
                <div style={{color: '#fadb14', fontSize: '0.9rem', marginBottom: '10px'}}>
                   <i className="fa-solid fa-star"></i> 4.5 
                </div>

                <div className="stat-row">
                   <div>
                      <small className="text-muted">Experience</small>
                      <div style={{fontWeight: 'bold'}}>{doctor.experience} yrs</div>
                   </div>
                   <div>
                      <small className="text-muted">Fees</small>
                      <div style={{fontWeight: 'bold'}}>₹{doctor.feesPerCunsaltation}</div>
                   </div>
                   <div>
                      <small className="text-muted">Timings</small>
                      <div style={{fontWeight: 'bold'}}>
                        {doctor.timings && doctor.timings[0]} - {doctor.timings && doctor.timings[1]}
                      </div>
                   </div>
                </div>
              </Card>

            </Col>
          ))
        ) : (
          // THIS SHOWS IF DB IS EMPTY
          <div className="text-center w-100 mt-3 text-muted">
            <h5>No Available Doctors Found</h5>
            <p>Please apply as a doctor to see data here.</p>
          </div>
        )}
      </Row>
    </Layout>
  );
};

export default HomePage;