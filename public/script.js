const tempEl = document.getElementById("temp");
const humEl = document.getElementById("hum");
const timeEl = document.getElementById("time");
const list = document.getElementById("list");
const btn = document.getElementById("fetch-btn");

// afficher la mesure actuelle
async function loadCurrent() {
  const res = await fetch("/api/readings/current");
  const r = await res.json();

  if (!r) {
    timeEl.textContent = "Aucune mesure, clique sur Fetch Now";
    return;
  }
  tempEl.textContent = r.temperature;
  humEl.textContent = r.humidity;
  timeEl.textContent = "Derniere mesure : " + new Date(r.timestamp).toLocaleString();
}

// afficher les mesures des dernieres 24h
async function loadLast24() {
  const res = await fetch("/api/readings/last24");
  const readings = await res.json();

  list.innerHTML = "";
  readings.forEach((r) => {
    list.innerHTML += `
      <tr>
        <td>${new Date(r.timestamp).toLocaleString()}</td>
        <td>${r.temperature}</td>
        <td>${r.humidity}</td>
      </tr>`;
  });
}

// bouton Fetch Now
btn.addEventListener("click", async () => {
  btn.disabled = true;
  btn.textContent = "Chargement...";

  await fetch("/api/readings/fetch-now", { method: "POST" });

  btn.disabled = false;
  btn.textContent = "Fetch Now";
  loadCurrent();
  loadLast24();
});

loadCurrent();
loadLast24();