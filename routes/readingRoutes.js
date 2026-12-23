const express = require("express");
const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

const router = express.Router();

// nouvelle mesure a la demande (bouton Fetch Now)
router.post("/readings/fetch-now", async (req, res) => {
  try {
    const data = await fetchWeather();
    const reading = await Reading.create(data);
    res.status(201).json(reading);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// derniere mesure
router.get("/readings/current", async (req, res) => {
  try {
    const reading = await Reading.findOne().sort({ timestamp: -1 });
    res.json(reading);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// mesures des dernieres 24 heures
router.get("/readings/last24", async (req, res) => {
  try {
    const depuis = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const readings = await Reading.find({ timestamp: { $gte: depuis } }).sort({ timestamp: -1 });
    res.json(readings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// toutes les mesures
router.get("/readings", async (req, res) => {
  try {
    const readings = await Reading.find().sort({ timestamp: -1 });
    res.json(readings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// supprimer une mesure
router.delete("/readings/:id", async (req, res) => {
  try {
    const reading = await Reading.findByIdAndDelete(req.params.id);
    if (!reading) {
      return res.status(404).json({ message: "Mesure non trouvee" });
    }
    res.json({ message: "Mesure supprimee" });
  } catch (err) {
    res.status(400).json({ message: "ID invalide" });
  }
});

module.exports = router;