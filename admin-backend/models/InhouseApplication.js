const mongoose = require("mongoose");

const inhouseApplicationSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  college: String,
  department: String,
  fromDate: String,
  toDate: String,
  status: String,
  inHouseStatus: String,
  entryTime: { type: Date, default: Date.now }
});

module.exports = mongoose.model("InhouseApplication", inhouseApplicationSchema);
