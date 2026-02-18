const doctorModel = require("../schemas/docModel");
const userModel = require("../schemas/userModel");

// 1. GET ALL USERS
const getAllUsersController = async (req, res) => {
  try {
    const users = await userModel.find({});
    res.status(200).send({
      success: true,
      message: "users data list",
      data: users,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "erorr while fetching users",
      error,
    });
  }
};

// 2. GET ALL DOCTORS
const getAllDoctorsController = async (req, res) => {
  try {
    const doctors = await doctorModel.find({});
    res.status(200).send({
      success: true,
      message: "Doctors Data list",
      data: doctors,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error while getting doctors data",
      error,
    });
  }
};

// 3. CHANGE ACCOUNT STATUS (Approve/Reject)
const changeAccountStatusController = async (req, res) => {
  try {
    const { doctorId, status } = req.body;
    const doctor = await doctorModel.findByIdAndUpdate(doctorId, { status });
    
    // Find the user to send notification
    const user = await userModel.findOne({ _id: doctor.userId });
    const notification = user.notification;
    
    notification.push({
      type: "doctor-account-request-updated",
      message: `Your Doctor Account Request Has ${status}`,
      onClickPath: "/notification",
    });

    // If approved, verify the user isDoctor = true
    user.isDoctor = status === "approved" ? true : false;
    await user.save();

    res.status(201).send({
      success: true,
      message: "Account Status Updated",
      data: doctor,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Account Status",
      error,
    });
  }
};

// 4. DELETE DOCTOR
const deleteDoctorController = async (req, res) => {
  try {
    const { doctorId, userId } = req.body;

    // 1. Delete the doctor record
    await doctorModel.findByIdAndDelete(doctorId);

    // 2. Update the User: set isDoctor to false
    const user = await userModel.findById(userId);
    if (user) {
      user.isDoctor = false;
      user.notification.push({
        type: "doctor-account-deleted",
        message: `Your Doctor Account has been removed by Admin`,
        onClickPath: "/notification",
      });
      await user.save();
    }

    res.status(200).send({
      success: true,
      message: "Doctor Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while deleting doctor",
      error,
    });
  }
};

// 5. ADD DOCTOR (ADMIN ONLY) - NEW FUNCTION
const addDoctorController = async (req, res) => {
  try {
    const { email, firstName, lastName, phone, address, specialization, experience, feesPerCunsaltation, timings } = req.body;
    
    // 1. Find the User by Email
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(200).send({ success: false, message: "User not found. Please register the user first." });
    }

    // 2. Check if already a doctor
    const existingDoctor = await doctorModel.findOne({ userId: user._id });
    if (existingDoctor) {
      return res.status(200).send({ success: false, message: "This user is already a doctor." });
    }

    // 3. Create New Doctor (Status = approved)
    const newDoctor = new doctorModel({
      ...req.body,
      userId: user._id,
      status: "approved", // <--- Auto-approved
    });
    await newDoctor.save();

    // 4. Update User Role
    user.isDoctor = true;
    await user.save();

    res.status(201).send({
      success: true,
      message: "Doctor Added Successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error adding doctor",
      error,
    });
  }
};

module.exports = {
  getAllDoctorsController,
  getAllUsersController,
  changeAccountStatusController,
  deleteDoctorController,
  addDoctorController, // <--- Added Export
};