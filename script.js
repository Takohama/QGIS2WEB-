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

const mapEl = document.getElementById("map");
const listEl = document.getElementById("location-list");
const infoTextEl = document.getElementById("info-text");

if (mapEl && typeof L !== "undefined") {
  const map = L.map("map").setView(locations[0].coords, 6);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  const buttons = [];

  const focusLocation = (index, zoomLevel = 13) => {
    const target = locations[index];
    if (!target) return;

    buttons.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === index);
    });

    map.setView(target.coords, zoomLevel, { animate: true });
    target.marker.openPopup();

    if (infoTextEl) {
      infoTextEl.textContent = `${target.name} — ${target.desc}`;
    }
  };

  locations.forEach((loc, index) => {
    const marker = L.marker(loc.coords)
      .addTo(map)
      .bindPopup(`<strong>${loc.name}</strong><br>${loc.desc}`);

    loc.marker = marker;
    marker.on("click", () => focusLocation(index, 13));

    if (listEl) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "location-btn";
      btn.textContent = loc.name;
      btn.addEventListener("click", () => focusLocation(index, 13));

      li.appendChild(btn);
      listEl.appendChild(li);
      buttons.push(btn);
    }
  });

  if (buttons.length > 0) {
    buttons[0].classList.add("active");
  }
  if (infoTextEl && locations[0]) {
    infoTextEl.textContent = `${locations[0].name} — ${locations[0].desc}`;
  }
}
