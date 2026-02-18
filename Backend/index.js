const express = require("express");
const colors = require("colors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
// 1. IMPORT USER MODEL (Required for the make-admin route)
const userModel = require("./schemas/userModel");

//dotenv config
dotenv.config();

//mongodb connection
connectDB();

//rest object
const app = express();

//middlewares
app.use(express.json());
app.use(morgan("dev"));

//routes
// 1. User Routes
app.use("/api/v1/user", require("./routes/userRoutes"));

// 2. Admin Routes
app.use("/api/v1/admin", require("./routes/adminRoutes"));

// 3. Doctor Routes (I ADDED THIS LINE)
app.use("/api/v1/doctor", require("./routes/doctorRoutes"));

// --- 4. TEMPORARY: MAKE ADMIN ROUTE ---
// Visit http://localhost:8080/make-admin to turn 'admin@gmail.com' into an Admin
app.get("/make-admin", async (req, res) => {
  try {
    const user = await userModel.findOneAndUpdate(
      { email: "admin@gmail.com" }, // The email you registered
      { isAdmin: true },            // The Update: set isAdmin to true
      { new: true }
    );
    if (user) {
      res.send(`<h1>Success! ${user.name} is now an Admin.</h1><p>You can go login now.</p>`);
    } else {
      res.send("<h1>Error: User not found.</h1><p>Did you register with <b>admin@gmail.com</b> first?</p>");
    }
  } catch (error) {
    console.log(error);
    res.send(error.message);
  }
});
// ----------------------------------------

//port
const port = process.env.PORT || 8080;

//listen port
app.listen(port, () => {
  console.log(
    `Server Running in ${process.env.NODE_ENV} Mode on port ${port}`
      .bgCyan.white
  );
});