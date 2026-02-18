import React from "react";
import { Tabs, message } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../../redux/features/userSlice";

const Notification = () => {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleMarkAllRead = async () => {
    try {
      const res = await axios.post(
        "/api/user/get-all-notification",
        { userId: user._id },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      if (res.data.success) {
        message.success(res.data.message);
        dispatch(setUser(res.data.data)); // Update Redux state with new notification lists
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Something went wrong");
    }
  };

  return (
    <div className="p-3">
      <h4 className="m-3 text-center">Notification Page</h4>
      <Tabs>
        <Tabs.TabPane tab="Unread" key={0}>
          <div className="d-flex justify-content-end">
            <h4 className="p-2" onClick={handleMarkAllRead} style={{ cursor: "pointer" }}>
              Mark All Read
            </h4>
          </div>
          {user?.notification.map((msg, index) => (
            <div className="card p-2 mt-2" key={index} onClick={() => navigate(msg.onClickPath)}>
              <div className="card-text">{msg.message}</div>
            </div>
          ))}
        </Tabs.TabPane>
        <Tabs.TabPane tab="Read" key={1}>
          <div className="d-flex justify-content-end">
            <h4 className="p-2" style={{ cursor: "pointer" }}>Delete All Read</h4>
          </div>
          {user?.seennotification.map((msg, index) => (
            <div className="card p-2 mt-2" key={index} onClick={() => navigate(msg.onClickPath)}>
              <div className="card-text">{msg.message}</div>
            </div>
          ))}
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};

export default Notification;