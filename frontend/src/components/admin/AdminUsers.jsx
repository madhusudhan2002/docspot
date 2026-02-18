import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, message } from "antd";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  // Fetch all users
  const getUsers = async () => {
    try {
      const res = await axios.get("/api/admin/getAllUsers", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (res.data.success) {
        setUsers(res.data.data);
      }
    } catch (error) {
      console.log(error);
      message.error("Error fetching users");
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // Ant Design Table Columns
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Doctor",
      dataIndex: "isDoctor",
      render: (text, record) => <span>{record.isDoctor ? "Yes" : "No"}</span>,
    },
    {
      title: "Actions",
      dataIndex: "actions",
      render: (text, record) => (
        <div className="d-flex">
          <button className="btn btn-danger">Block</button>
        </div>
      ),
    },
  ];

  return (
    <div className="m-3">
      <h3 className="text-center m-2">Users List</h3>
      <Table columns={columns} dataSource={users} rowKey="_id" />
    </div>
  );
};

export default AdminUsers;