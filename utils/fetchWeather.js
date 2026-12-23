const axios = require("axios");

const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current_weather=true&hourly=relativehumidity_2m";

async function fetchWeather() {
  const response = await axios.get(URL);
  const data = response.data;

  // temperature actuelle
  const temperature = data.current_weather.temperature;

  // l'humidite est par heure : on cherche l'heure actuelle dans la liste
  // ex : "2026-12-23T09:15" -> "2026-12-23T09"
  const heure = data.current_weather.time.slice(0, 13);
  let index = data.hourly.time.findIndex((t) => t.slice(0, 13) === heure);
  if (index === -1) index = 0;

  const humidity = data.hourly.relativehumidity_2m[index];

  return {
    temperature: temperature,
    humidity: humidity,
    timestamp: new Date()
  };
}

module.exports = fetchWeather;