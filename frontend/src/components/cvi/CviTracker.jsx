import { useEffect, useRef, useState } from "react";
import useRealtime from "../../hooks/useRealtime";

const CviTracker = ({ cviId }) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [pathLine, setPathLine] = useState(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(null);
  const [pathHistory, setPathHistory] = useState([]);

  const { cviLocations } = useRealtime();

  // Initialize map
  useEffect(() => {
    if (mapRef.current?._leaflet_id) {
      return;
    }

    // Add Leaflet CSS
    const leafletCss = document.createElement("link");
    leafletCss.rel = "stylesheet";
    leafletCss.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(leafletCss);

    const initMap = () => {
      const L = window.L;
      if (!L) return;

      // Clear any existing map instance
      if (mapRef.current?._leaflet_id) {
        mapRef.current._leaflet_id = null;
      }

      const newMap = L.map("tracker-map", {
        zoomAnimation: true,
        fadeAnimation: true,
        markerZoomAnimation: true,
        preferCanvas: true,
      }).setView([36.7538, 3.0588], 12); // Center on Algiers by default

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(newMap);

      // Wait for map to be ready
      newMap.whenReady(() => {
        setMap(newMap);
        setIsMapReady(true);
      });

      return newMap;
    };

    // Load Leaflet script
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = initMap;
    document.head.appendChild(script);

    return () => {
      if (map) {
        map.remove();
      }
      document.head.removeChild(leafletCss);
      const scriptEl = document.querySelector('script[src*="leaflet.js"]');
      if (scriptEl) {
        document.head.removeChild(scriptEl);
      }
    };
  }, []);

  // Update CVI position on the map
  useEffect(() => {
    if (!map || !isMapReady || !cviLocations) return;

    const L = window.L;
    if (!L) return;

    // Find the CVI with the matching ID
    const cviData = cviLocations.find((cvi) => cvi.id === parseInt(cviId));

    if (cviData && cviData.location) {
      const { latitude, longitude } = cviData.location;
      const position = [latitude, longitude];

      // Add to path history
      setPathHistory((prev) => {
        // Avoid duplicate positions
        if (prev.length > 0) {
          const lastPos = prev[prev.length - 1];
          if (lastPos[0] === latitude && lastPos[1] === longitude) {
            return prev;
          }
        }
        return [...prev, position];
      });

      setCurrentPosition(position);

      // Create or update marker
      if (!marker) {
        // Create custom icon for CVI
        const cviIcon = L.divIcon({
          html: `
            <div class="relative">
              <div class="bg-green-500 rounded-full h-6 w-6 border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-md">
                ${cviData.name ? cviData.name.charAt(0) : "C"}
              </div>
              ${
                cviData.status === "active"
                  ? '<div class="absolute -top-1 -right-1 bg-green-500 rounded-full h-2 w-2 border border-white"></div>'
                  : cviData.status === "inactive"
                  ? '<div class="absolute -top-1 -right-1 bg-gray-500 rounded-full h-2 w-2 border border-white"></div>'
                  : '<div class="absolute -top-1 -right-1 bg-yellow-500 rounded-full h-2 w-2 border border-white"></div>'
              }
            </div>
          `,
          className: "custom-div-icon",
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        const newMarker = L.marker(position, { icon: cviIcon })
          .bindPopup(
            `
            <div class="p-2">
              <h3 class="font-bold">${cviData.name}</h3>
              <p>Statut: ${
                cviData.status === "active"
                  ? "Actif"
                  : cviData.status === "inactive"
                  ? "Inactif"
                  : "En pause"
              }</p>
              <p>Zone: ${cviData.zone}</p>
              <p>Dernière mise à jour: ${cviData.lastUpdate}</p>
              ${
                cviData.currentTask
                  ? `<p>Tâche actuelle: ${cviData.currentTask}</p>`
                  : ""
              }
            </div>
          `
          )
          .addTo(map);

        setMarker(newMarker);

        // Center map on marker position
        map.setView(position, 13);
      } else {
        // Update existing marker position
        marker.setLatLng(position);
      }

      // Create or update path line
      if (pathHistory.length > 1) {
        if (pathLine) {
          pathLine.remove();
        }

        const newPathLine = L.polyline(pathHistory, {
          color: "#3B82F6", // blue-500
          weight: 3,
          opacity: 0.7,
          lineJoin: "round",
        }).addTo(map);

        setPathLine(newPathLine);
      }
    }
  }, [map, isMapReady, cviLocations, cviId, marker, pathLine, pathHistory]);

  return (
    <div className="h-full w-full bg-gray-100 rounded-lg overflow-hidden">
      <div id="tracker-map" ref={mapRef} className="w-full h-full"></div>
    </div>
  );
};

export default CviTracker;
