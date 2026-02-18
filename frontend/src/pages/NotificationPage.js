import React from "react";
import Layout from "../components/common/Layout";
import { Tabs, message } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { showLoading, hideLoading } from "../redux/features/alertSlice";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const NotificationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);

  // 1. Mark ONE Notification as Read
  const handleSingleRead = async (notificationMgs) => {
    try {
      dispatch(showLoading());
      const res = await axios.post(
        "/api/v1/user/mark-notification-read",
        { userId: user._id, notificationToMark: notificationMgs },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      dispatch(hideLoading());
      if (res.data.success) {
        // Navigate if path is different, otherwise just reload
        if (notificationMgs.onClickPath !== "/notification") {
             navigate(notificationMgs.onClickPath);
        }
        window.location.reload(); // Reload to update the list
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
      message.error("Something went wrong");
    }
  };

  // 2. Mark ALL as Read
  const handleMarkAllRead = async () => {
    try {
      dispatch(showLoading());
      const res = await axios.post(
        "/api/v1/user/get-all-notification",
        { userId: user._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      dispatch(hideLoading());
      if (res.data.success) {
        message.success(res.data.message);
        window.location.reload();
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
      message.error("something went wrong");
    }
  };

  // 3. Delete ALL Read
  const handleDeleteAllRead = async () => {
    try {
      dispatch(showLoading());
      const res = await axios.post(
        "/api/v1/user/delete-all-notification",
        { userId: user._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      dispatch(hideLoading());
      if (res.data.success) {
        message.success(res.data.message);
        window.location.reload();
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
      message.error("Something went wrong in notifications");
    }
  };

  return (
    <Layout>
      <h4 className="p-3 text-center">Notification Page</h4>
      <Tabs>
        <Tabs.TabPane tab="UnRead" key={0}>
          <div className="d-flex justify-content-end">
            <h4 className="p-2" style={{ cursor: "pointer", color: "blue" }} onClick={handleMarkAllRead}>
              Mark all as read
            </h4>
          </div>

          {/* UNREAD LIST */}
          {user?.notification.map((notificationMgs, index) => (
            <div
              className="card m-2"
              style={{ cursor: "pointer", border: "1px solid #ddd" }}
              key={index}
              onClick={() => handleSingleRead(notificationMgs)}
            >
              <div className="card-body">
                {notificationMgs.message}
              </div>
            </div>
          ))}
        </Tabs.TabPane>
        
        <Tabs.TabPane tab="Read" key={1}>
          <div className="d-flex justify-content-end">
            <h4
              className="p-2 text-danger"
              style={{ cursor: "pointer" }}
              onClick={handleDeleteAllRead}
            >
              Delete all read
            </h4>
          </div>
          
          {/* READ LIST */}
          {user?.seennotification.map((notificationMgs, index) => (
            <div
              className="card m-2"
              style={{ cursor: "pointer", backgroundColor: "#f8f9fa" }}
              key={index}
              onClick={() => navigate(notificationMgs.onClickPath)}
            >
              <div className="card-body text-muted">
                {notificationMgs.message}
              </div>
            </div>
          ))}
        </Tabs.TabPane>
      </Tabs>
    </Layout>
  );
};

export default NotificationPage;