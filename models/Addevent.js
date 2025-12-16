const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  category: String,
  location: String,
  date: String,
  time: String,
  price: Number,
  seats: Number,
  image: String
});

// FIX: Prevent OverwriteModelError
module.exports = mongoose.models.Event || mongoose.model("Event", eventSchema);
