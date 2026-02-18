import React from "react";
import "../styles/LayoutStyles.css"; // We will create this CSS next
import { userMenu, adminMenu } from "../Data/data";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, message } from "antd";

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const SidebarMenu = userMenu; // Default to user menu for now

  // Logout Function
  const handleLogout = () => {
    localStorage.clear();
    message.success("Logout Successfully");
    navigate("/login");
  };

  return (
    <div className="main">
      <div className="layout">
        
        {/* SIDEBAR SECTION */}
        <div className="sidebar">
          <div className="logo">
            <h6>DOC SPOT</h6>
            <hr />
          </div>
          <div className="menu">
            {SidebarMenu.map((menu) => {
              const isActive = location.pathname === menu.path;
              return (
                <div key={menu.name} className={`menu-item ${isActive && "active"}`}>
                  <i className={menu.icon}></i>
                  <Link to={menu.path}>{menu.name}</Link>
                </div>
              );
            })}
            <div className={`menu-item `} onClick={handleLogout}>
              <i className="fa-solid fa-right-from-bracket"></i>
              <Link to="/login">Logout</Link>
            </div>
          </div>
        </div>

        {/* CONTENT SECTION */}
        <div className="content">
          <div className="header">
            <div className="header-content">
              <Badge count={0} showZero>
                <i className="fa-solid fa-bell"></i>
              </Badge>
              <Link to="/profile">Admin User</Link>
            </div>
          </div>
          <div className="body">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Layout;