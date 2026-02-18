import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { hideLoading, showLoading } from "../../redux/features/alertSlice";
import { setUser } from "../../redux/features/userSlice";

export default function ProtectedRoute({ children }) {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    // 1. We define the function INSIDE useEffect to avoid warnings
    const getUser = async () => {
      try {
        dispatch(showLoading());
        
        // API call
        const res = await axios.post(
          "/api/v1/user/getUserData",
          { token: localStorage.getItem("token") },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        
        dispatch(hideLoading());
        
        if (res.data.success) {
          // Success: Update Redux state
          dispatch(setUser(res.data.data)); 
        } else {
          // Fail: Clear storage and redirect
          localStorage.clear();
          return <Navigate to="/login" />;
        }
      } catch (error) {
        dispatch(hideLoading());
        localStorage.clear();
        console.log(error);
      }
    };

    // 2. Logic: If no user in State, but Token exists in LocalStorage -> Fetch User
    if (!user) {
      getUser();
    }
  }, [user, dispatch]); // 'getUser' is no longer a dependency here

  // 3. Render Logic
  if (localStorage.getItem("token")) {
    return children;
  } else {
    return <Navigate to="/login" />;
  }
}