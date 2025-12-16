const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const User = require("./models/ User");
const EventRoutes = require("./Routes/eventRoutes");
const AuthRoutes = require("./Routes/authRoutes");



const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Express Server is Running!");
  });
  
// MongoDB Connection
mongoose
  .connect("mongodb+srv://kumarjothikumar25_db_user:JO6117@cluster0.59mzz6f.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));
  

  app.use("/events",EventRoutes)
  app.use("/auth",AuthRoutes);
  

// Start server
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
