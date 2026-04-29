const express = require("express");
const Leave = require("../models/Leave");
const User = require("../models/User");
const { authMiddleware, isManager } = require("../middleware/authMiddleware");

const router = express.Router();

// Apply for leave
router.post("/apply", authMiddleware, async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const leave = new Leave({
      userId: req.user.id,
      leaveType,
      startDate,
      endDate,
      reason,
    });

    await leave.save();
    res.status(201).json({ message: "Leave application submitted", leave });
  } catch (error) {
    res.status(500).json({ message: "Error applying for leave", error: error.message });
  }
});

// Get my leaves
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const leaves = await Leave.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: "Error fetching leaves" });
  }
});

// Get all pending leaves (manager/admin)
router.get("/pending", authMiddleware, isManager, async (req, res) => {
  try {
    const leaves = await Leave.find({ status: "pending" })
      .populate("userId", "firstName lastName email employeeId")
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: "Error fetching pending leaves" });
  }
});

// Get all leaves for a specific employee (manager/admin)
router.get("/employee/:userId", authMiddleware, isManager, async (req, res) => {
  try {
    const leaves = await Leave.find({ userId: req.params.userId })
      .populate("userId", "firstName lastName email employeeId")
      .populate("reviewedBy", "firstName lastName")
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: "Error fetching employee leaves", error: error.message });
  }
});

// Approve leave
router.put("/:leaveId/approve", authMiddleware, isManager, async (req, res) => {
  try {
    const { comments } = req.body;
    const leave = await Leave.findByIdAndUpdate(
      req.params.leaveId,
      {
        status: "approved",
        reviewedBy: req.user.id,
        reviewComments: comments || "",
      },
      { new: true }
    );

    // Update user's leave balance
    const user = await User.findById(leave.userId);
    user.leaveBalance.used += leave.totalDays;
    user.leaveBalance.remaining = user.leaveBalance.totalDays - user.leaveBalance.used;
    await user.save();

    res.json({ message: "Leave approved", leave });
  } catch (error) {
    res.status(500).json({ message: "Error approving leave" });
  }
});

// Reject leave
router.put("/:leaveId/reject", authMiddleware, isManager, async (req, res) => {
  try {
    const { comments } = req.body;
    const leave = await Leave.findByIdAndUpdate(
      req.params.leaveId,
      {
        status: "rejected",
        reviewedBy: req.user.id,
        reviewComments: comments || "",
      },
      { new: true }
    );
    res.json({ message: "Leave rejected", leave });
  } catch (error) {
    res.status(500).json({ message: "Error rejecting leave" });
  }
});

// Cancel leave (employee)
router.put("/:leaveId/cancel", authMiddleware, async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.leaveId);

    if (leave.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Cannot cancel others' leave" });
    }

    if (leave.status === "approved") {
      const user = await User.findById(leave.userId);
      user.leaveBalance.used -= leave.totalDays;
      user.leaveBalance.remaining = user.leaveBalance.totalDays - user.leaveBalance.used;
      await user.save();
    }

    leave.status = "cancelled";
    await leave.save();

    res.json({ message: "Leave cancelled", leave });
  } catch (error) {
    res.status(500).json({ message: "Error cancelling leave" });
  }
});

// Get leave stats
router.get("/stats/my", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const leaves = await Leave.find({ userId: req.user.id });

    const stats = {
      totalDays: user.leaveBalance.totalDays,
      usedDays: user.leaveBalance.used,
      remainingDays: user.leaveBalance.remaining,
      approved: leaves.filter((l) => l.status === "approved").length,
      pending: leaves.filter((l) => l.status === "pending").length,
      rejected: leaves.filter((l) => l.status === "rejected").length,
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Error fetching stats" });
  }
});

module.exports = router;
