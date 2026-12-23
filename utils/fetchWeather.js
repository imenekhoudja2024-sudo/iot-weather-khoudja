const axios = require("axios");

// coordonnees d'Alger
const LAT = 36.75;
const LON = 3.06;

// API principale : Open-Meteo
async function fromOpenMeteo() {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true&hourly=relativehumidity_2m`;
  const response = await axios.get(url);
  const data = response.data;

  const temperature = data.current_weather.temperature;

  // l'humidite est par heure : on cherche l'heure actuelle dans la liste
  const heure = data.current_weather.time.slice(0, 13);
  let index = data.hourly.time.findIndex((t) => t.slice(0, 13) === heure);
  if (index === -1) index = 0;

  return { temperature: temperature, humidity: data.hourly.relativehumidity_2m[index] };
}

// API de secours : MET Norway (si Open-Meteo refuse, ex : erreur 429 sur Render)
async function fromMetNorway() {
  const url = `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${LAT}&lon=${LON}`;
  const response = await axios.get(url, {
    headers: { "User-Agent": "iot-weather-khoudja (projet etudiant USTHB)" }
  });
  const details = response.data.properties.timeseries[0].data.instant.details;

  return { temperature: details.air_temperature, humidity: details.relative_humidity };
}

async function fetchWeather() {
  let mesure;
  try {
    mesure = await fromOpenMeteo();
  } catch (err) {
    console.log("Open-Meteo indisponible (" + err.message + "), on utilise MET Norway");
    mesure = await fromMetNorway();
  }

  return {
    temperature: mesure.temperature,
    humidity: mesure.humidity,
    timestamp: new Date()
  };
}

module.exports = fetchWeather;
