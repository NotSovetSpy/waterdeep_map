"use strict";

function pinIcon(color) {
  // Match the Zoom Map silhouette and anchor the visible tip, not the SVG edge.
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "30");
  svg.setAttribute("height", "30");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute("d", "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7m0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z");
  path.setAttribute("fill", color);
  path.setAttribute("stroke", "#fffdf7");
  path.setAttribute("stroke-linejoin", "round");
  svg.append(path);
  return L.divIcon({
    className: "map-pin", html: svg, iconSize: [30, 30],
    iconAnchor: [15, 27.5], tooltipAnchor: [0, -26]
  });
}
