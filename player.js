"use strict";

const data = window.PLAYER_MAP;
const map = L.map("map", { crs: L.CRS.Simple, minZoom: -6, maxZoom: 3 });
const bounds = [[0, 0], [data.height, data.width]];
L.imageOverlay("map.webp", bounds).addTo(map);
map.fitBounds(bounds);
for (const marker of data.markers) {
  const label = document.createElement("span");
  label.textContent = marker.name;
  L.circleMarker([data.height * (1 - marker.y), data.width * marker.x], {
    radius: 7, weight: 2, color: "#fffdf7", fillColor: "#795336", fillOpacity: 0.95
  }).bindPopup(label).addTo(map);
}
