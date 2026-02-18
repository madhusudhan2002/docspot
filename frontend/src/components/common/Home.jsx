import React, { useEffect, useState } from "react";
import axios from "axios";
import { Row } from "antd";
import DoctorList from "../user/DoctorList"; // We will create this next

const HomePage = () => {
  const [doctors, setDoctors] = useState([]);

  const getUserData = async () => {
    try {
      const res = await axios.get("/api/user/getAllDoctors", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      if (res.data.success) {
        setDoctors(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  return (
    <div className="m-3">
      <h3 className="text-center my-3">Home Page</h3>
      <Row>
        {doctors && doctors.map((doctor) => <DoctorList doctor={doctor} key={doctor._id} />)}
      </Row>
    </div>
  );
};

export default HomePage;

