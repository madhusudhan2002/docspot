const express = require("express");
const {
  loginController,
  registerController,
  authController,
  applyDoctorController,
  getAllNotificationController,
  deleteAllNotificationController,
  markNotificationReadController,
  bookAppointmentController,
  bookingAvailabilityController,
  getUserAppointmentsController,
  updateUserProfileController,
  getAllDoctorsController, // <--- 1. IMPORT THIS
} = require("../controllers/userC");

const authMiddleware = require("../middlewares/authMiddleware");

// router object
const router = express.Router();

// routes
router.post("/login", loginController);
router.post("/register", registerController);
router.post("/getUserData", authMiddleware, authController);
router.post("/apply-doctor", authMiddleware, applyDoctorController);
router.post("/get-all-notification", authMiddleware, getAllNotificationController);
router.post("/delete-all-notification", authMiddleware, deleteAllNotificationController);
router.post("/mark-notification-read", authMiddleware, markNotificationReadController);
router.post("/book-appointment", authMiddleware, bookAppointmentController);
router.post("/booking-availbility", authMiddleware, bookingAvailabilityController);
router.get("/user-appointments", authMiddleware, getUserAppointmentsController);
router.post("/update-profile", authMiddleware, updateUserProfileController);

// 2. ADD THIS MISSING ROUTE
router.get("/getAllDoctors", authMiddleware, getAllDoctorsController);

module.exports = router;