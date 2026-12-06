// Ganti koordinat dan data di bawah ini sesuai tempat yang ingin ditampilkan
const locations = [
  {
    name: "Titik Contoh 1",
    coords: [-2.6815, 111.6225],
    desc: "Contoh titik lokasi awal. Ganti koordinat dan deskripsi sesuai kebutuhan proyekmu."
  },
  {
    name: "Titik Contoh 2",
    coords: [-7.2575, 112.7521],
    desc: "Contoh titik lokasi tambahan pada peta interaktif."
  }
];

const map = L.map("map").setView(locations[0].coords, 6);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const listEl = document.getElementById("location-list");
const infoTextEl = document.getElementById("info-text");

locations.forEach((loc, index) => {
  const marker = L.marker(loc.coords)
    .addTo(map)
    .bindPopup(`<strong>${loc.name}</strong><br>${loc.desc}`);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "location-btn";
  btn.textContent = loc.name;

  const selectLocation = () => {
    document.querySelectorAll(".location-btn").forEach((el) => {
      el.classList.remove("active");
    });
    btn.classList.add("active");
    map.setView(loc.coords, 13, { animate: true });
    marker.openPopup();
    infoTextEl.textContent = `${loc.name} — ${loc.desc}`;
  };

  marker.on("click", selectLocation);
  btn.addEventListener("click", selectLocation);

  const li = document.createElement("li");
  li.appendChild(btn);
  listEl.appendChild(li);

  if (index === 0) {
    btn.classList.add("active");
    infoTextEl.textContent = `${loc.name} — ${loc.desc}`;
  }
});
