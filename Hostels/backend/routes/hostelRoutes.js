
const express = require("express");
const HostelEnrollment = require("../models/HostelEnrollment");

const router = express.Router();

// Hostel Enrollment Route
router.post("/enroll", async (req, res) => {
  try {
    const formData = req.body;

    // Generate a unique enrollment ID
    formData.enrollmentId = `EID${Date.now()}`;

    // Save enrollment details to MongoDB
    const newEnrollment = new HostelEnrollment(formData);
    await newEnrollment.save();

    res.status(201).json({
      message: "Enrollment successful!",
      enrollmentId: formData.enrollmentId,
    });

  } catch (error) {
    console.error("Error enrolling student:", error);

    res.status(500).json({
      error: "Failed to enroll student",
    });
  }
});

module.exports = router;
