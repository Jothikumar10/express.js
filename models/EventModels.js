const mongoose = require("mongoose");
const EventSchema = new mongoose.Schema({
  title: {                // e.g., "Tech Summit Bangladesh"
    type: String,
    required: true,
  },
  image: {                // URL to the event image
    type: String,
    required: true,
  },
  category: {             // e.g., "Technology"
    type: String,
    required: true,
  },
  location: {             // e.g., "Dhaka"
    type: String,
    required: true,
  },
  date: {                 // e.g., "2025-11-16"
    type: Date,
    required: true,
  },
  startTime: {            // e.g., "21:00"
    type: String,
    required: true,
  },
  endTime: {              // e.g., "22:00"
    type: String,
    required: true,
  },
  price: {                // e.g., 2500
    type: Number,
    required: true,
  },
  availableSeats: {       // e.g., 900
    type: Number,
    required: true,
  },
}, { timestamps: true }); // automatically adds createdAt and updatedAt

module.exports = mongoose.model("Event", EventSchema);
