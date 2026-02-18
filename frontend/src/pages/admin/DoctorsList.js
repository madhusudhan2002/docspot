import React, { useEffect, useState } from "react";
import Layout from "../../components/common/Layout";
import axios from "axios";
import { Table, Button, message, Modal } from "antd"; // Removed Form imports
import { useNavigate } from "react-router-dom"; // <--- Import useNavigate

const DoctorsList = () => {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate(); // <--- Initialize Hook

  // Fetch Doctors
  const getDoctors = async () => {
    try {
      const res = await axios.get("/api/v1/admin/getAllDoctors", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (res.data.success) {
        setDoctors(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Handle Status Change (Approve/Reject)
  const handleAccountStatus = async (record, status) => {
    try {
      const res = await axios.post(
        "/api/v1/admin/changeAccountStatus",
        { doctorId: record._id, userId: record.userId, status: status },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      if (res.data.success) {
        message.success(res.data.message);
        window.location.reload();
      }
    } catch (error) {
      message.error("Something Went Wrong");
    }
  };

  // Handle Delete Doctor
  const handleDelete = async (record) => {
    Modal.confirm({
      title: "Are you sure you want to delete this doctor?",
      content: "This action cannot be undone.",
      onOk: async () => {
        try {
          const res = await axios.post(
            "/api/v1/admin/deleteDoctor",
            { doctorId: record._id, userId: record.userId },
            {
              headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            }
          );
          if (res.data.success) {
            message.success(res.data.message);
            window.location.reload();
          }
        } catch (error) {
          message.error("Something went wrong while deleting");
        }
      },
    });
  };

  useEffect(() => {
    getDoctors();
  }, []);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (text, record) => <span>{record.firstName} {record.lastName}</span>,
    },
    { title: "Specialization", dataIndex: "specialization" },
    { title: "Status", dataIndex: "status" },
    { title: "Phone", dataIndex: "phone" },
    {
      title: "Actions",
      dataIndex: "actions",
      render: (text, record) => (
        <div className="d-flex">
          {record.status === "pending" ? (
            <button className="btn btn-success m-1" onClick={() => handleAccountStatus(record, "approved")}>Approve</button>
          ) : (
            <button className="btn btn-warning m-1" onClick={() => handleAccountStatus(record, "rejected")}>Reject</button>
          )}
          <button className="btn btn-danger m-1" onClick={() => handleDelete(record)}>Delete</button>
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <div className="d-flex justify-content-between m-3">
        <h1 className="text-center">All Doctors List</h1>
        
        {/* BUTTON NOW NAVIGATES TO THE NEW PAGE INSTEAD OF OPENING A MODAL */}
        <Button type="primary" onClick={() => navigate("/admin/add-doctor")}>
          + Add New Doctor
        </Button>
      </div>
      <Table columns={columns} dataSource={doctors} />
    </Layout>
  );
};

export default DoctorsList;