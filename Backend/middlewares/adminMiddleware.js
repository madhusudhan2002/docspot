const userModel = require("../schemas/userModel");

module.exports = async (req, res, next) => {
  try {
    // 1. Find the user based on the ID from the token (authMiddleware adds userId to req.body)
    const user = await userModel.findById(req.body.userId);
    
    // 2. Check the Secret Flag
    if (user.isAdmin) {
      // Allow access
      next();
    } else {
      // Block access
      return res.status(401).send({
        message: "Auth Failed. Admin Access Only.",
        success: false,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(401).send({
      message: "Auth Failed, ADMIN API",
      success: false,
    });
  }
};