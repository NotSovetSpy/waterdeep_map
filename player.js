"use strict";

const data = window.PLAYER_MAP;
const map = L.map("map", { crs: L.CRS.Simple, minZoom: -6, maxZoom: 3, attributionControl: false });
const bounds = [[0, 0], [data.height, data.width]];
L.imageOverlay("map.webp", bounds).addTo(map);
map.fitBounds(bounds);
const showNames = document.getElementById("show-names");
const preferenceKey = "waterdeep-map:show-names";
try {
  showNames.checked = localStorage.getItem(preferenceKey) === "true";
} catch {
  // Storage may be disabled or unavailable for local files.
}

const pins = L.layerGroup().addTo(map);
let activeTooltip;
map.on("tooltipopen", ({ tooltip }) => {
  if (tooltip.options.permanent) return;
  if (activeTooltip !== tooltip) activeTooltip?.close();
  activeTooltip = tooltip;
});
map.on("click", () => activeTooltip?.close());

function updateNames() {
  activeTooltip = null;
  pins.clearLayers();
  for (const marker of data.markers) {
    const label = document.createElement("span");
    label.textContent = marker.name;
    const point = [data.height * (1 - marker.y), data.width * marker.x];
    const pin = L.marker(point, { icon: pinIcon("#dc2020") })
      .bindTooltip(label, { direction: "top", permanent: showNames.checked })
      .addTo(pins);
    pin.getElement().setAttribute("aria-label", marker.name);
  }
}

showNames.addEventListener("change", () => {
  updateNames();
  try {
    localStorage.setItem(preferenceKey, String(showNames.checked));
  } catch {
    // The toggle still works for this visit.
  }
});
updateNames();
