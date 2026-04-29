const express = require("express");
const User = require("../models/User");
const { authMiddleware, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all employees (admin only)
router.get("/", authMiddleware, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

// Get single user
router.get("/:userId", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" });
  }
});

// Update user (admin)
router.put("/:userId", authMiddleware, isAdmin, async (req, res) => {
  try {
    const { firstName, lastName, email, department, role } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { firstName, lastName, email, department, role },
      { new: true }
    ).select("-password");
    res.json({ message: "User updated", user });
  } catch (error) {
    res.status(500).json({ message: "Error updating user" });
  }
});

// Update leave balance (admin)
router.put("/:userId/balance", authMiddleware, isAdmin, async (req, res) => {
  try {
    const { totalDays } = req.body;
    const user = await User.findById(req.params.userId);
    user.leaveBalance.totalDays = totalDays;
    user.leaveBalance.remaining = totalDays - user.leaveBalance.used;
    await user.save();
    res.json({ message: "Leave balance updated", user });
  } catch (error) {
    res.status(500).json({ message: "Error updating balance" });
  }
});

// Delete user (admin)
router.delete("/:userId", authMiddleware, isAdmin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.userId);
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user" });
  }
});

module.exports = router;
