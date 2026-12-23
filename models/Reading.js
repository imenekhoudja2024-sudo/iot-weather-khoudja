const mongoose = require("mongoose");

// une mesure du capteur
const readingSchema = new mongoose.Schema({
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  timestamp: { type: Date, required: true }
});

module.exports = mongoose.model("Reading", readingSchema);