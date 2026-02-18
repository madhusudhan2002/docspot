import React, { useState, useEffect } from "react";
import Layout from "../components/common/Layout";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { DatePicker, TimePicker, message, Card, Col, Row, Button, Tag } from "antd"; 
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { showLoading, hideLoading } from "../redux/features/alertSlice";

const BookingPage = () => {
  const { user } = useSelector((state) => state.user);
  const params = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [isAvailable, setIsAvailable] = useState(false);
  const dispatch = useDispatch();

  // 1. Fetch Doctor Data
  useEffect(() => {
    const getDoctorData = async () => {
      try {
        const res = await axios.post(
          "/api/v1/doctor/getDoctorById",
          { doctorId: params.doctorId },
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );
        if (res.data.success) {
          setDoctor(res.data.data);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getDoctorData();
  }, [params.doctorId]);

  // --- HELPER FUNCTION: CALCULATE SHIFT ---
  const getShiftLabel = (timeString) => {
    if (!timeString) return "";
    // Extract the hour (e.g., "09:00" -> 9)
    const hour = parseInt(timeString.split(":")[0]);
    
    if (hour >= 5 && hour < 12) return "Morning Shift ☀️";
    if (hour >= 12 && hour < 17) return "Afternoon Shift 🌤️";
    if (hour >= 17 && hour < 21) return "Evening Shift 🌆";
    return
  };
  // ----------------------------------------

  // 2. Check Availability
  const handleAvailability = async () => {
    try {
      if (!date || !time) {
        return message.error("Date & Time Required");
      }
      dispatch(showLoading());
      const res = await axios.post(
        "/api/v1/user/booking-availbility",
        { doctorId: params.doctorId, date, time },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      dispatch(hideLoading());
      if (res.data.success) {
        setIsAvailable(true);
        message.success("Slot is Available!");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
    }
  };

  // 3. Book Appointment
  const handleBooking = async () => {
    try {
      if (!date && !time) {
        return message.error("Date & Time Required");
      }
      dispatch(showLoading());
      const res = await axios.post(
        "/api/v1/user/book-appointment",
        {
          doctorId: params.doctorId,
          userId: user._id,
          doctorInfo: doctor,
          userInfo: user,
          date: date,
          time: time,
        },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      dispatch(hideLoading());
      if (res.data.success) {
        message.success(res.data.message);
        navigate("/appointments");
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
    }
  };

  return (
    <Layout>
      <div className="container mt-4" style={{ display: 'flex', justifyContent: 'center' }}>
        {doctor ? (
          <Card 
            title={<h4 className="text-center m-0">Book Appointment</h4>}
            className="shadow-sm"
            style={{ width: '100%', maxWidth: '600px', borderRadius: '10px' }}
          >
            {/* DOCTOR DETAILS HEADER */}
            <div className="text-center mb-4">
               <h5 className="text-primary">Dr. {doctor.firstName} {doctor.lastName}</h5>
               <p className="text-secondary mb-1">
                 <i className="fa-solid fa-stethoscope me-2"></i>{doctor.specialization}
               </p>
               
               {/* FEES & TIMINGS SECTION */}
               <div className="d-flex justify-content-center gap-3 mt-2">
                 <Tag color="green" style={{ fontSize: '14px', padding: '5px 10px' }}>
                    Fees: ₹{doctor.feesPerCunsaltation}
                 </Tag>
                 {doctor.timings && (
                   <Tag color="blue" style={{ fontSize: '14px', padding: '5px 10px' }}>
                     {getShiftLabel(doctor.timings[0])}: {doctor.timings[0]} - {doctor.timings[1]}
                   </Tag>
                 )}
               </div>
            </div>
            
            <hr />

            {/* BOOKING FORM */}
            <div className="d-flex flex-column gap-3 p-3">
              <Row gutter={20}>
                 <Col xs={24} sm={24} md={24} lg={24}>
                   <label className="fw-bold mb-1">Select Date:</label>
                   <DatePicker
                      className="w-100 mb-3"
                      format="DD-MM-YYYY"
                      onChange={(value) => {
                        setIsAvailable(false);
                        setDate(moment(value).format("DD-MM-YYYY"));
                      }}
                    />
                 </Col>
                 <Col xs={24} sm={24} md={24} lg={24}>
                   <label className="fw-bold mb-1">Select Time:</label>
                   <TimePicker
                      className="w-100 mb-3"
                      use12Hours={true}
                      format="h:mm a"
                      onChange={(value) => {
                        setIsAvailable(false);
                        setTime(moment(value).format("HH:mm"));
                      }}
                    />
                 </Col>
              </Row>

              {/* ACTION BUTTONS */}
              <div className="d-flex justify-content-between mt-2">
                 <Button 
                   type="default" 
                   onClick={handleAvailability}
                   className="w-50 me-2"
                   style={{backgroundColor: '#e6f7ff', borderColor: '#1890ff', color: '#1890ff'}}
                 >
                   Check Availability
                 </Button>

                 <Button 
                   type="primary" 
                   onClick={handleBooking}
                   disabled={!isAvailable}
                   className="w-50 ms-2"
                 >
                   Book Now
                 </Button>
              </div>
            </div>
          </Card>
        ) : (
          <div className="text-center mt-5">
             <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
             </div>
             <p className="mt-2">Loading Doctor Details...</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default BookingPage;