const express = require("express");
const { 
  getDoctorInfoController, 
  updateProfileController, 
  getDoctorByIdController,
  getDoctorAppointmentsController, 
  updateStatusController 
} = require("../controllers/doctorC");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

// 1. GET DOCTOR INFO (For Profile Page)
router.post("/getDoctorInfo", authMiddleware, getDoctorInfoController);

// 2. UPDATE PROFILE
router.post("/updateProfile", authMiddleware, updateProfileController);

// 3. GET SINGLE DOCTOR INFO (For Booking Page)
router.post("/getDoctorById", authMiddleware, getDoctorByIdController);

// 4. GET APPOINTMENTS (Doctor's View)
router.get("/doctor-appointments", authMiddleware, getDoctorAppointmentsController);

// 5. UPDATE APPOINTMENT STATUS (Approve/Reject)
router.post("/update-status", authMiddleware, updateStatusController);

module.exports = router;