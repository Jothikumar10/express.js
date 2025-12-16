// filepath: /Users/apple/Documents/Server/controllers/getevents.js
const Event = require("../models/EventModels");

const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.status(200).json(event);
  } catch (err) {
    console.error("Error fetching event by ID:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { getEventById };