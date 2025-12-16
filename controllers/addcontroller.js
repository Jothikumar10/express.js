const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  eventName: String,
  description: String,
  date: String,
  location: String
});

// IMPORTANT FIX
module.exports = mongoose.models.Event || mongoose.model("Event", eventSchema);

module.exports = mongoose.model("Event", eventSchema);