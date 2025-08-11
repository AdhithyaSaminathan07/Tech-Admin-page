// models/Inhouse.js
const mongoose = require("mongoose");

const inhouseSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  college: String,
  department: String,
  fromDate: String,
  toDate: String,
  status: { type: String, default: "Entry" } // ✅ allows Entry/Exit updates
});

// module.exports = mongoose.model("Inhouse", inhouseSchema);
module.exports = mongoose.model("Inhouse", inhouseSchema, "inhouses");
