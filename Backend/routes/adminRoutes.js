const express = require("express");
const {
  getAllUsersController,
  getAllDoctorsController,
  changeAccountStatusController,
  deleteDoctorController,
  addDoctorController,
} = require("../controllers/adminC");
const authMiddleware = require("../middlewares/authMiddleware");
const doctorModel = require("../schemas/docModel"); // Imported for the fix

const router = express.Router();

// GET METHOD || USERS
router.get("/getAllUsers", authMiddleware, getAllUsersController);

// GET METHOD || DOCTORS
router.get("/getAllDoctors", authMiddleware, getAllDoctorsController);

// POST ACCOUNT STATUS
router.post("/changeAccountStatus", authMiddleware, changeAccountStatusController);

// POST DELETE DOCTOR 
router.post("/deleteDoctor", authMiddleware, deleteDoctorController); 

// POST ADD DOCTOR 
router.post("/addDoctor", authMiddleware, addDoctorController);


// ==========================================================
// --- TEMPORARY FIX ROUTE (RUN ONCE THEN DELETE) ---
// ==========================================================
router.get("/update-fee-fix", async (req, res) => {
  try {
    // We search by phone number to be precise
    const doctor = await doctorModel.findOneAndUpdate(
      { phone: "8125610782" }, // The doctor's phone number
      { feesPerCunsaltation: 800 }, // The new fee
      { new: true }
    );
    
    if(doctor) {
        res.send(`<h1 style="color:green">Success! Fee Updated to: ${doctor.feesPerCunsaltation}</h1>`);
    } else {
        res.send(`<h1 style="color:red">Doctor Not Found. Check the phone number.</h1>`);
    }
  } catch (error) {
    res.send(error.message);
  }
});
// ==========================================================

module.exports = router;