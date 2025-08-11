const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const internshipRoutes = require("./routers/internships");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/internshipDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error(err));

// ✅ Routes
app.use("/api", internshipRoutes); // All internship routes will start with /api

// ✅ Start Server
app.listen(5001, () => {
  console.log("🚀 Server running on port 5001");
});
