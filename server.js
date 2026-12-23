const express = require("express");
const mongoose = require("mongoose");
const axios = require("axios");
const Reading = require("./models/Reading");
const fetchWeather = require("./utils/fetchWeather");

const app = express();
const PORT = process.env.PORT || 3000;

// en local : MongoDB sur le PC / en ligne : MongoDB Atlas (variable d'environnement)
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/WeatherDB";

// connexion a mongodb
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connecte a MongoDB"))
  .catch((err) => console.log("Erreur de connexion :", err.message));

// pour lire le JSON
app.use(express.json());

// frontend
app.use(express.static("public"));

// routes de l'API
const readingRoutes = require("./routes/readingRoutes");
app.use("/api", readingRoutes);

// recuperer une mesure et l'enregistrer
async function fetchAndStore() {
  try {
    const data = await fetchWeather();
    await Reading.create(data);
    console.log("Nouvelle mesure :", data.temperature, "C,", data.humidity, "%");
  } catch (err) {
    console.log("Erreur mesure :", err.message);
  }
}

// collecte automatique toutes les heures (simulation IoT)
setInterval(fetchAndStore, 60 * 60 * 1000);

app.listen(PORT, () => {
  console.log("Serveur lance sur http://localhost:" + PORT);
});