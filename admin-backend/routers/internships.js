const express = require("express");
const router = express.Router();
const Internship = require("../models/internship");

// Register Student
router.post("/register", async (req, res) => {
  try {
    const student = new Internship(req.body);
    await student.save();
    res.status(200).json({ message: "Registration successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Students
router.get("/students", async (req, res) => {
  try {
    const students = await Internship.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Confirm Student
router.post("/confirm-student", async (req, res) => {
  try {
    const { email } = req.body;
    const updated = await Internship.findOneAndUpdate(
      { email },
      { status: "Confirmed" },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json({ message: "Student confirmed", student: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Only Confirmed Students
router.get("/confirmed", async (req, res) => {
  try {
    const confirmedStudents = await Internship.find({ status: "Confirmed" });
    res.status(200).json(confirmedStudents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
