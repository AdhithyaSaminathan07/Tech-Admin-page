const express = require("express");
const router = express.Router();
const Internship = require("../models/internship");
const InhouseApplication = require("../models/InhouseApplication");

// Copy data on Entry click
router.post("/entry/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Find in confirmed interns
    const student = await Internship.findById(id).lean(); // lean() gives plain JS object
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Remove the _id so MongoDB can create a new one
    delete student._id;

    // Create inhouse record
    const newEntry = new InhouseApplication({
      ...student,
      inHouseStatus: "Entry",
      entryTime: new Date()
    });

    await newEntry.save();

    // Update in internship collection
    await Internship.findByIdAndUpdate(id, { inHouseStatus: "Entry" });

    res.json({ message: "Entry recorded and data copied successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
