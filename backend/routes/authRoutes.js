const express = require("express");

console.log("AUTH ROUTES LOADED");

const {
  registerUser,
  loginUser,
  getUsers,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

const router = express.Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  console.log("✅ TEST ROUTE HIT");
  res.json({
    success: true,
    message: "Auth route working",
  });
});

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", protect, admin, getUsers);

module.exports = router;