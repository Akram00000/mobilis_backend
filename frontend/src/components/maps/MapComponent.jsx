import { useEffect, useRef, useState, useMemo } from "react";
import useRealtime from "../../hooks/useRealtime";
import zoningService from "../../services/zoning";

const MapComponent = ({ salesPoints = [], paths = [], role, userWilaya }) => {
  const mapRef = useRef(null);
  const mapDivRef = useRef(null);
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [markerCluster, setMarkerCluster] = useState(null);
  const [zonePolygons, setZonePolygons] = useState([]);
  const [pathLines, setPathLines] = useState([]);
  const [cviMarkers, setCviMarkers] = useState([]);
  const [isMapReady, setIsMapReady] = useState(false);
  const [selectedCvi, setSelectedCvi] = useState(null);
  const [mapLoading, setMapLoading] = useState(true);
  const [mapError, setMapError] = useState(null);
  const [wilayaList, setWilayaList] = useState([]);
  const [selectedWilaya, setSelectedWilaya] = useState(userWilaya || null);
  const [geoJSONData, setGeoJSONData] = useState(null);
  const mapInitializedRef = useRef(false); // Track if map was initialized
  const initialViewSetRef = useRef(false); // Fit the view to the agents only once

  const { cviLocations } = useRealtime();

  // Algeria map bounds
  const ALGERIA_BOUNDS = {
    minLat: 18.96,
    maxLat: 37.09,
    minLng: -4.67,
    maxLng: 10.99,
  };

  // Load GeoJSON data
  useEffect(() => {
    const loadGeoJSON = async () => {
      try {
        const data = await zoningService.getGeoJSON(role, userWilaya);
        console.log("Loaded GeoJSON data:", data);
        setGeoJSONData(data);

        // Get list of wilayas for dropdown (only for admin)
        if (role === "admin" && data && data.geojson) {
          const wilayas = Object.keys(data.geojson).filter(
            (w) => data.geojson[w] !== null && data.geojson[w].features
          );
          setWilayaList(wilayas);

          // Set first wilaya with data as default if none selected
          if (!selectedWilaya && wilayas.length > 0) {
            setSelectedWilaya(wilayas[0]);
          }
        } else if (role === "manager" && userWilaya) {
          // For managers, always set their assigned wilaya
          setSelectedWilaya(userWilaya);
        }

        setMapLoading(false);
      } catch (error) {
        console.error("Error loading GeoJSON:", error);
        setMapError("Failed to load zone data");
        setMapLoading(false);
      }
    };

    loadGeoJSON();
  }, [role, userWilaya]);

  // Initialize Leaflet scripts and CSS
  const loadLeafletResources = () => {
    return new Promise((resolve, reject) => {
      // Add Leaflet CSS if not already added
      if (!document.querySelector('link[href*="leaflet.css"]')) {
        const leafletCss = document.createElement("link");
        leafletCss.rel = "stylesheet";
        leafletCss.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(leafletCss);
      }

      // Add MarkerCluster CSS if not already added
      if (!document.querySelector('link[href*="MarkerCluster.css"]')) {
        const markerClusterCss = document.createElement("link");
        markerClusterCss.rel = "stylesheet";
        markerClusterCss.href =
          "https://unpkg.com/leaflet.markercluster@1.4.1/dist/MarkerCluster.css";
        document.head.appendChild(markerClusterCss);
      }

      if (!document.querySelector('link[href*="MarkerCluster.Default.css"]')) {
        const markerClusterDefaultCss = document.createElement("link");
        markerClusterDefaultCss.rel = "stylesheet";
        markerClusterDefaultCss.href =
          "https://unpkg.com/leaflet.markercluster@1.4.1/dist/MarkerCluster.Default.css";
        document.head.appendChild(markerClusterDefaultCss);
      }

      // Check if Leaflet is already loaded
      if (window.L) {
        resolve(window.L);
        return;
      }

      const leafletScript = document.createElement("script");
      leafletScript.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      leafletScript.onload = () => {
        const markerClusterScript = document.createElement("script");
        markerClusterScript.src =
          "https://unpkg.com/leaflet.markercluster@1.4.1/dist/leaflet.markercluster.js";
        markerClusterScript.onload = () => {
          resolve(window.L);
        };
        markerClusterScript.onerror = (error) => {
          reject(new Error("Failed to load MarkerCluster script"));
        };
        document.head.appendChild(markerClusterScript);
      };
      leafletScript.onerror = (error) => {
        reject(new Error("Failed to load Leaflet script"));
      };
      document.head.appendChild(leafletScript);
    });
  };

  // Initialize map with robust error handling and retry mechanism
  useEffect(() => {
    let isMounted = true;
    let initInterval = null;
    let retryCount = 0;
    const MAX_RETRIES = 3;

    // Function to initialize the map after ensuring container exists
    const initializeMap = async () => {
      if (!isMounted || !mapDivRef.current || mapInitializedRef.current) return;

      try {
        // Ensure the map container exists with proper dimensions
        const mapContainer = document.getElementById("map-container");
        if (!mapContainer) {
          console.error("Map container not found, retrying...");
          if (retryCount < MAX_RETRIES) {
            retryCount++;
            return; // Try again on next interval
          } else {
            throw new Error(
              "Map container element not found after multiple attempts"
            );
          }
        }

        // Ensure the container has dimensions
        if (mapContainer.clientHeight === 0 || mapContainer.clientWidth === 0) {
          console.log(
            "Map container has zero dimensions, setting default height"
          );
          mapContainer.style.height = "400px";
          mapContainer.style.width = "100%";
        }

        // Load Leaflet if needed
        const L = await loadLeafletResources();

        // Create the map instance
        console.log("Creating map instance...");
        const newMap = L.map("map-container", {
          zoomAnimation: false,
          fadeAnimation: false,
          markerZoomAnimation: false,
          preferCanvas: true,
          maxZoom: 18,
          minZoom: 5,
          // Add worldCopyJump to fix gray corner issues
          worldCopyJump: true,
          // Add maxBounds to restrict panning outside Algeria + buffer zone
          maxBounds: [
            [ALGERIA_BOUNDS.minLat - 5, ALGERIA_BOUNDS.minLng - 5],
            [ALGERIA_BOUNDS.maxLat + 5, ALGERIA_BOUNDS.maxLng + 5],
          ],
        }).setView([28.0339, 1.6596], 6);

        // Update tile layer configuration to fix gray corners
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors",
          noWrap: false, // Change to false to fix gray corners
          bounds: [
            [ALGERIA_BOUNDS.minLat - 5, ALGERIA_BOUNDS.minLng - 5],
            [ALGERIA_BOUNDS.maxLat + 5, ALGERIA_BOUNDS.maxLng + 5],
          ],
        }).addTo(newMap);

        // Set up the map and clear the initialization timer
        mapRef.current = newMap;
        setMap(newMap);
        setIsMapReady(true);
        mapInitializedRef.current = true;

        // Force a resize to ensure proper rendering
        setTimeout(() => {
          if (newMap && isMounted) {
            console.log("Invalidating map size...");
            newMap.invalidateSize(true);
          }
        }, 300);

        // Clear initialization interval
        if (initInterval) {
          clearInterval(initInterval);
        }

        console.log("Map initialization complete");
      } catch (error) {
        console.error("Error initializing map:", error);
        if (retryCount < MAX_RETRIES) {
          console.log(
            `Retrying map initialization (${retryCount + 1}/${MAX_RETRIES})...`
          );
          retryCount++;
        } else {
          setMapError(`Error initializing map: ${error.message}`);
          setMapLoading(false);
          if (initInterval) {
            clearInterval(initInterval);
          }
        }
      }
    };

    // Function to handle window resize events
    const handleResize = () => {
      if (mapRef.current) {
        console.log("Window resized, invalidating map size");
        mapRef.current.invalidateSize(true);
      }
    };

    // Start trying to initialize the map
    if (!mapInitializedRef.current) {
      // Try immediately
      initializeMap();

      // And also set up an interval for retries if it failed
      initInterval = setInterval(initializeMap, 500);
    }

    // Add resize listener
    window.addEventListener("resize", handleResize);

    // Force a resize event to make sure all components are properly sized
    window.dispatchEvent(new Event("resize"));

    // Cleanup function
    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
      if (initInterval) {
        clearInterval(initInterval);
      }
      if (mapRef.current) {
        mapRef.current.remove();
      }
    };
  }, []);

  // Re-invalidate map size when container appears or changes dimensions
  useEffect(() => {
    if (!map || !isMapReady) return;

    const resizeObserver = new ResizeObserver((entries) => {
      console.log("Container resized, invalidating map");
      map.invalidateSize(true);
    });

    const mapContainer = document.getElementById("map-container");
    if (mapContainer) {
      resizeObserver.observe(mapContainer);
    }

    return () => {
      if (mapContainer) {
        resizeObserver.unobserve(mapContainer);
      }
    };
  }, [map, isMapReady]);

  // Process GeoJSON data with more robust approach similar to Python script
  const processGeoJSONData = useMemo(() => {
    if (!geoJSONData) return { zones: [], points: [], metadata: {} };

    try {
      console.log("Processing GeoJSON data");

      // Extract the appropriate geojson data based on selected wilaya
      let geojsonData = geoJSONData;

      // Handle nested 'geojson' structure (as in Python script)
      if (geojsonData.geojson) {
        if (selectedWilaya && geojsonData.geojson[selectedWilaya]) {
          geojsonData = geojsonData.geojson[selectedWilaya];
        } else {
          geojsonData = geojsonData.geojson;
        }
      }

      console.log("Extracted GeoJSON data:", geojsonData);

      // Extract metadata
      const metadata = geojsonData.metadata || {};

      // Find zone features - robust approach to handle different structures
      let zoneFeatures = [];

      // Check if features exist directly
      if (geojsonData.features && Array.isArray(geojsonData.features)) {
        zoneFeatures = geojsonData.features;
      }
      // If no direct features, look for nested structure
      else if (typeof geojsonData === "object") {
        // Look through each key for potential features array
        for (const key of Object.keys(geojsonData)) {
          if (key !== "type" && key !== "metadata" && key !== "points") {
            const potentialFeatures = geojsonData[key];
            if (
              Array.isArray(potentialFeatures) &&
              potentialFeatures.length > 0
            ) {
              // Check if these look like features (have geometry)
              if (potentialFeatures.some((item) => item && item.geometry)) {
                zoneFeatures = potentialFeatures;
                console.log(`Found features in key: ${key}`);
                break;
              }
            }
          }
        }
      }

      console.log(`Found ${zoneFeatures.length} zone features`);

      // Validate and filter zone features
      const validZoneFeatures = zoneFeatures.filter(
        (feature) =>
          feature &&
          feature.properties &&
          feature.geometry &&
          feature.geometry.type === "Polygon" &&
          feature.geometry.coordinates &&
          feature.geometry.coordinates.length > 0 &&
          feature.properties.zone_id !== undefined
      );

      console.log(`Found ${validZoneFeatures.length} valid zone features`);

      // Find point features
      let pointFeatures = [];
      const pointsData = geojsonData.points || {};

      if (pointsData.features && Array.isArray(pointsData.features)) {
        pointFeatures = pointsData.features.filter(
          (point) =>
            point &&
            point.geometry &&
            point.geometry.type === "Point" &&
            point.geometry.coordinates &&
            point.properties &&
            point.properties.zone_id !== undefined
        );
      }

      console.log(`Found ${pointFeatures.length} point features`);

      // Calculate map center from points (similar to Python script)
      let centerLat = null,
        centerLon = null;

      if (pointFeatures.length > 0) {
        let lats = [],
          lons = [];

        for (const feature of pointFeatures) {
          const coords = feature.geometry.coordinates;
          if (Array.isArray(coords) && coords.length >= 2) {
            const lon = coords[0];
            const lat = coords[1];

            if (typeof lon === "number" && typeof lat === "number") {
              lons.push(lon);
              lats.push(lat);
            }
          }
        }

        if (lats.length > 0 && lons.length > 0) {
          centerLat = lats.reduce((sum, lat) => sum + lat, 0) / lats.length;
          centerLon = lons.reduce((sum, lon) => sum + lon, 0) / lons.length;
          console.log(
            `Map center calculated from points: (${centerLat}, ${centerLon})`
          );
        }
      }

      // If no center calculated from points, try from zones
      if (centerLat === null || centerLon === null) {
        let allCoords = [];

        for (const feature of validZoneFeatures) {
          if (feature.geometry.type === "Polygon") {
            const coords = feature.geometry.coordinates[0];
            if (Array.isArray(coords)) {
              allCoords = allCoords.concat(coords);
            }
          }
        }

        if (allCoords.length > 0) {
          const lons = allCoords
            .map((coord) => coord[0])
            .filter((lon) => typeof lon === "number");
          const lats = allCoords
            .map((coord) => coord[1])
            .filter((lat) => typeof lat === "number");

          if (lats.length > 0 && lons.length > 0) {
            centerLat = lats.reduce((sum, lat) => sum + lat, 0) / lats.length;
            centerLon = lons.reduce((sum, lon) => sum + lon, 0) / lons.length;
            console.log(
              `Map center calculated from zone polygons: (${centerLat}, ${centerLon})`
            );
          }
        }
      }

      // Default to Algeria center if still no center
      if (centerLat === null || centerLon === null) {
        centerLat = 36.7; // Default for Algeria
        centerLon = 3.2;
        console.log(`Using default map center: (${centerLat}, ${centerLon})`);
      }

      // Generate colors for zones (Rainbow colors as in Python script)
      const zoneIds = [
        ...new Set(validZoneFeatures.map((f) => f.properties.zone_id)),
      ].sort();
      console.log(`Zone IDs found: ${zoneIds.join(", ")}`);

      const zoneColors = {};

      if (zoneIds.length > 0) {
        // Generate a rainbow color palette similar to Python's plt.cm.rainbow
        const colors = [];
        const numColors = Math.max(zoneIds.length, 20);

        for (let i = 0; i < numColors; i++) {
          const hue = (i / numColors) * 360;
          const sat = 0.7; // 70% saturation
          const light = 0.5; // 50% lightness

          // Convert HSL to hex
          const c = (1 - Math.abs(2 * light - 1)) * sat;
          const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
          const m = light - c / 2;

          let r, g, b;

          if (hue < 60) {
            [r, g, b] = [c, x, 0];
          } else if (hue < 120) {
            [r, g, b] = [x, c, 0];
          } else if (hue < 180) {
            [r, g, b] = [0, c, x];
          } else if (hue < 240) {
            [r, g, b] = [0, x, c];
          } else if (hue < 300) {
            [r, g, b] = [x, 0, c];
          } else {
            [r, g, b] = [c, 0, x];
          }

          const rHex = Math.round((r + m) * 255)
            .toString(16)
            .padStart(2, "0");
          const gHex = Math.round((g + m) * 255)
            .toString(16)
            .padStart(2, "0");
          const bHex = Math.round((b + m) * 255)
            .toString(16)
            .padStart(2, "0");

          colors.push(`#${rHex}${gHex}${bHex}`);
        }

        zoneIds.forEach((zoneId, index) => {
          zoneColors[zoneId] = colors[index % colors.length];
        });
      }

      return {
        zones: validZoneFeatures.map((feature) => ({
          ...feature,
          color: zoneColors[feature.properties.zone_id] || "#AAAAAA",
        })),
        points: pointFeatures,
        metadata,
        zoneColors,
        mapCenter: [centerLat, centerLon],
      };
    } catch (error) {
      console.error("Error processing GeoJSON data:", error);
      return { zones: [], points: [], metadata: {} };
    }
  }, [geoJSONData, selectedWilaya]);

  // Render zones on map using processed GeoJSON data
  useEffect(() => {
    if (!map || !isMapReady) {
      console.log("Map not ready for rendering zones");
      return;
    }

    const processedData = processGeoJSONData;
    if (
      !processedData ||
      !processedData.zones ||
      processedData.zones.length === 0
    ) {
      console.log("No zone data to render");
      return;
    }

    try {
      const L = window.L;
      if (!L) {
        console.error("Leaflet not available for zone rendering");
        return;
      }

      console.log("Starting to render zones on map");

      // Remove existing zone polygons
      zonePolygons.forEach((polygon) => {
        if (polygon && map) {
          map.removeLayer(polygon);
        }
      });

      // Create a feature group for all map elements
      const featureGroup = L.featureGroup();
      const newPolygons = [];

      console.log(`Rendering ${processedData.zones.length} zones on map`);

      // Add zone polygons (first with fill, no borders)
      processedData.zones.forEach((zoneFeature, index) => {
        try {
          if (
            zoneFeature.geometry.coordinates &&
            zoneFeature.geometry.coordinates[0]
          ) {
            const coords = zoneFeature.geometry.coordinates[0];

            // Convert GeoJSON [lon, lat] to Leaflet [lat, lon]
            const latLngs = coords.map((coord) => [coord[1], coord[0]]);

            const properties = zoneFeature.properties;
            const zoneId = properties.zone_id;
            const color = zoneFeature.color;

            // Create filled polygon
            const fillPolygon = L.polygon(latLngs, {
              fillColor: color,
              color: color,
              weight: 0,
              fillOpacity: 0.3,
            });

            // Create tooltip with zone info
            const communesStr = Array.isArray(properties.communes)
              ? properties.communes.slice(0, 5).join("<br>")
              : properties.commune || "";

            const tooltipHtml = `
              <div style="font-family: Arial; font-size: 12px; max-width: 300px;">
                <h4>Zone ${zoneId}</h4>
                <b>Points:</b> ${properties.points_count || 0}<br>
                ${
                  properties.workload_formatted
                    ? `<b>Workload:</b> ${properties.workload_formatted}<br>`
                    : ""
                }
                ${
                  properties.travel_distance_km
                    ? `<b>Travel Distance:</b> ${properties.travel_distance_km.toFixed(
                        2
                      )} km<br>`
                    : ""
                }
                <b>Communes (${properties.communes_count || 1}):</b><br>
                ${communesStr}
              </div>
            `;

            fillPolygon.bindTooltip(tooltipHtml);
            fillPolygon.addTo(map);
            featureGroup.addLayer(fillPolygon);
            newPolygons.push(fillPolygon);

            // Log progress periodically to avoid console flooding
            if (index % 10 === 0) {
              console.log(
                `Added ${index} of ${processedData.zones.length} zone polygons`
              );
            }
          }
        } catch (error) {
          console.error("Error adding zone polygon:", error);
        }
      });

      // Add explicit zone boundaries with bold lines
      processedData.zones.forEach((zoneFeature) => {
        try {
          if (
            zoneFeature.geometry.coordinates &&
            zoneFeature.geometry.coordinates[0]
          ) {
            const coords = zoneFeature.geometry.coordinates[0];
            const latLngs = coords.map((coord) => [coord[1], coord[0]]);

            // Create border polygon (no fill, just border)
            const borderPolygon = L.polygon(latLngs, {
              fillColor: "none",
              color: "#000000",
              weight: 2.5,
              opacity: 0.7,
              fillOpacity: 0,
            });

            borderPolygon.addTo(map);
            featureGroup.addLayer(borderPolygon);
            newPolygons.push(borderPolygon);
          }
        } catch (error) {
          console.error("Error adding zone border:", error);
        }
      });

      // Add point features if available
      if (processedData.points && processedData.points.length > 0) {
        console.log(`Adding ${processedData.points.length} point features`);
        processedData.points.forEach((point, index) => {
          try {
            if (point.geometry && point.geometry.coordinates) {
              const [lon, lat] = point.geometry.coordinates;
              const properties = point.properties;
              const zoneId = properties.zone_id;
              const zoneColor = processedData.zoneColors[zoneId] || "#000000";

              // Create custom icon
              const pointIcon = L.divIcon({
                html: `<div style="background-color: #FFFFFF; border-radius: 50%; height: 6px; width: 6px; border: 1px solid ${zoneColor};"></div>`,
                className: "point-marker",
                iconSize: [6, 6],
                iconAnchor: [3, 3],
              });

              const marker = L.marker([lat, lon], { icon: pointIcon });

              // Create popup with point info
              const popupHtml = `
                <div style="font-family: Arial; font-size: 12px;">
                  <b>Zone:</b> ${zoneId}<br>
                  <b>Commune:</b> ${properties.commune || "Unknown"}
                </div>
              `;

              marker.bindPopup(popupHtml);
              marker.addTo(map);
              featureGroup.addLayer(marker);
              newPolygons.push(marker);

              // Log progress periodically
              if (index % 100 === 0 && index > 0) {
                console.log(
                  `Added ${index} of ${processedData.points.length} points`
                );
              }
            }
          } catch (error) {
            console.error("Error adding point:", error);
          }
        });
      }

      // Add legend (similar to Python script)
      if (document.getElementById("map-legend")) {
        document.getElementById("map-legend").remove();
      }

      const legend = L.control({ position: "bottomleft" });

      legend.onAdd = function () {
        const div = L.DomUtil.create("div", "info legend");
        div.id = "map-legend";
        div.style.backgroundColor = "white";
        div.style.padding = "10px";
        div.style.borderRadius = "5px";
        div.style.border = "2px solid grey";
        div.style.maxWidth = "200px";

        let legendHtml = '<h5 style="margin: 0 0 5px 0;">Legend</h5>';

        // Sort zones by ID for consistent legend
        const sortedZones = [...processedData.zones].sort(
          (a, b) => (a.properties.zone_id || 0) - (b.properties.zone_id || 0)
        );

        sortedZones.forEach((zone) => {
          const properties = zone.properties;
          const zoneId = properties.zone_id;
          const color = zone.color;

          legendHtml += `
            <div>
              <span style="display: inline-block; width: 12px; height: 12px; 
                        background-color: ${color}; margin-right: 5px;"></span>
              <span style="font-size: 12px;">Zone ${zoneId}: 
                ${
                  properties.points_count
                    ? `${properties.points_count} pts`
                    : ""
                }
                ${
                  properties.workload_formatted
                    ? `, ${properties.workload_formatted}`
                    : ""
                }
                ${
                  properties.travel_distance_km
                    ? `, ${properties.travel_distance_km.toFixed(1)} km`
                    : ""
                }
              </span>
            </div>
          `;
        });

        div.innerHTML = legendHtml;
        return div;
      };

      legend.addTo(map);

      // Add title with stats (similar to Python script)
      if (document.getElementById("map-title")) {
        document.getElementById("map-title").remove();
      }

      const title = L.control({ position: "topleft" });

      title.onAdd = function () {
        const div = L.DomUtil.create("div", "info title");
        div.id = "map-title";
        div.style.backgroundColor = "white";
        div.style.padding = "10px";
        div.style.borderRadius = "5px";
        div.style.border = "2px solid grey";
        div.style.width = "220px";

        const numZones = processedData.zones.length;
        const numPoints = processedData.metadata.total_points || 0;
        const totalTravel =
          processedData.metadata.total_travel_distance_km || 0;

        const titleHtml = `
          <h4 style="margin: 0; text-align: center;">Territory Map</h4>
          <p style="margin: 5px 0 0 0; font-size: 12px; text-align: center;">
            ${numZones} Zones • ${numPoints} Points<br>
            Total Travel: ${totalTravel.toFixed(1)} km
          </p>
        `;

        div.innerHTML = titleHtml;
        return div;
      };

      title.addTo(map);

      // Set map view to calculated center from points/zones
      if (processedData.mapCenter) {
        console.log(`Setting map center to: ${processedData.mapCenter}`);
        map.setView(processedData.mapCenter, 11);
      }

      // Fit map to zone bounds
      if (featureGroup.getLayers().length > 0) {
        try {
          console.log("Fitting map to bounds of all features");
          map.fitBounds(featureGroup.getBounds(), { padding: [50, 50] });
        } catch (error) {
          console.error("Error fitting bounds:", error);
        }
      }

      setZonePolygons(newPolygons);
      console.log("Finished rendering zones on map");

      // Force a map refresh after everything is added
      setTimeout(() => {
        if (map) {
          map.invalidateSize(true);
        }
      }, 500);
    } catch (error) {
      console.error("Error rendering map:", error);
    }
  }, [map, isMapReady, processGeoJSONData]);

  // Add sales points to map
  useEffect(() => {
    if (!map || !isMapReady || salesPoints.length === 0) return;

    try {
      const L = window.L;
      if (!L) return;

      // Clean up existing markers if any
      if (markers.length > 0) {
        markers.forEach((marker) => {
          if (marker && map) {
            map.removeLayer(marker);
          }
        });
      }

      // Clean up existing marker clusters
      if (markerCluster && map) {
        map.removeLayer(markerCluster);
      }

      console.log(`Adding ${salesPoints.length} sales points to map`);

      // Create marker cluster group
      const cluster = L.markerClusterGroup({
        disableClusteringAtZoom: 15,
        maxClusterRadius: 50,
        spiderfyOnMaxZoom: true,
      });

      const newMarkers = salesPoints
        .map((point) => {
          if (!point.latitude || !point.longitude) return null;

          // Create marker
          const marker = L.marker([point.latitude, point.longitude], {
            title: point.name || "Point de vente",
          });

          // Add popup with info
          marker.bindPopup(`
          <div>
            <b>${point.name || "Point de vente"}</b><br>
            ${point.city ? `<span>${point.city}</span>` : ""}
          </div>
        `);

          // Add to cluster
          cluster.addLayer(marker);

          return marker;
        })
        .filter(Boolean);

      // Add cluster to map
      map.addLayer(cluster);

      // Store references
      setMarkers(newMarkers);
      setMarkerCluster(cluster);

      console.log(`Added ${newMarkers.length} sales point markers`);
    } catch (error) {
      console.error("Error adding sales points to map:", error);
    }
  }, [map, isMapReady, salesPoints]);

  // Add CVI locations from real-time data
  // Add CVI locations from real-time data
  useEffect(() => {
    if (!map || !isMapReady || !cviLocations || cviLocations.length === 0)
      return;

    try {
      const L = window.L;
      if (!L) return;

      // Clean up existing CVI markers
      cviMarkers.forEach((marker) => {
        if (marker && map) {
          map.removeLayer(marker);
        }
      });

      console.log(`Adding ${cviLocations.length} CVI locations to map`);

      // Create new markers
      const newCviMarkers = cviLocations
        .map((cvi) => {
          if (
            !cvi.location ||
            !cvi.location.latitude ||
            !cvi.location.longitude
          )
            return null;

          // Create a more distinctive icon based on CVI status
          const statusColor =
            cvi.status === "active"
              ? "#34D399"
              : cvi.status === "break"
              ? "#FBBF24"
              : "#9CA3AF";

          // First letter of name for the icon
          const initial = (cvi.name || "A").charAt(0).toUpperCase();

          // Create a more visible icon with the CVI's initial
          const cviIcon = L.divIcon({
            html: `
          <div style="
            background-color: ${statusColor}; 
            border-radius: 50%; 
            width: 28px; 
            height: 28px; 
            border: 2px solid white; 
            box-shadow: 0 0 4px rgba(0,0,0,0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: white;
            font-size: 14px;
          ">
            ${initial}
          </div>
        `,
            className: "cvi-marker",
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          });

          // Create marker
          const marker = L.marker(
            [cvi.location.latitude, cvi.location.longitude],
            {
              icon: cviIcon,
              title: cvi.name,
              zIndexOffset: 1000, // Make CVI markers appear above other markers
            }
          );

          // Add popup with CVI info
          marker.bindPopup(
            `
        <div style="font-family: Arial, sans-serif; min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; color: #333;">${
            cvi.name
          }</h3>
          <div style="margin-bottom: 5px;">
            <span style="
              display: inline-block;
              padding: 2px 8px;
              border-radius: 10px;
              font-size: 12px;
              font-weight: bold;
              background-color: ${statusColor};
              color: white;
            ">
              ${
                cvi.status === "active"
                  ? "Actif"
                  : cvi.status === "break"
                  ? "En pause"
                  : "Inactif"
              }
            </span>
          </div>
          <div style="font-size: 13px; color: #555;">
            ${cvi.zone ? `<div><strong>Zone:</strong> ${cvi.zone}</div>` : ""}
            <div><strong>Dernière mise à jour:</strong> ${cvi.lastUpdate}</div>
            ${
              cvi.currentTask
                ? `<div><strong>Tâche:</strong> ${cvi.currentTask}</div>`
                : ""
            }
          </div>
        </div>
      `,
            {
              offset: [0, -14], // Offset popup to appear above the marker
            }
          );

          // Add click handler to select CVI
          marker.on("click", () => {
            setSelectedCvi(cvi.id);
          });

          // Add to map
          marker.addTo(map);

          // Add a "pulse" effect around the marker for active CVIs
          if (cvi.status === "active") {
            const pulseIcon = L.divIcon({
              html: `
            <div style="
              position: relative;
              width: 40px;
              height: 40px;
            ">
              <div style="
                position: absolute;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                background-color: ${statusColor};
                opacity: 0.4;
                animation: pulse 2s infinite;
                top: -6px;
                left: -6px;
              "></div>
            </div>
            <style>
              @keyframes pulse {
                0% {
                  transform: scale(0.5);
                  opacity: 0.4;
                }
                50% {
                  opacity: 0.2;
                }
                100% {
                  transform: scale(1.2);
                  opacity: 0;
                }
              }
            </style>
          `,
              className: "cvi-pulse",
              iconSize: [40, 40],
              iconAnchor: [20, 20],
            });

            const pulseMarker = L.marker(
              [cvi.location.latitude, cvi.location.longitude],
              {
                icon: pulseIcon,
                zIndexOffset: 999, // Place below the actual marker but above other map elements
              }
            ).addTo(map);

            return [marker, pulseMarker]; // Return both markers for active CVIs
          }

          return marker;
        })
        .flat()
        .filter(Boolean); // Flatten the array of marker pairs and remove nulls

      setCviMarkers(newCviMarkers);

      // Only adjust the map view on initial load, not on subsequent updates
      // We'll use a ref to track if we've already done the initial adjustment
      if (
        newCviMarkers.length > 0 &&
        map &&
        cviLocations.length > 0 &&
        !initialViewSetRef.current
      ) {
        try {
          // Dynamically build bounds based on CVI markers
          const cviPoints = cviLocations
            .filter(
              (cvi) =>
                cvi.location && cvi.location.latitude && cvi.location.longitude
            )
            .map((cvi) => [cvi.location.latitude, cvi.location.longitude]);

          if (cviPoints.length > 0) {
            // Create a bounds object from CVI points
            const bounds = L.latLngBounds(cviPoints);

            // Only set the view once on initial load
            map.fitBounds(bounds, {
              padding: [50, 50],
              maxZoom: 12, // Limit max zoom level for a better initial view
            });

            // Mark that we've set the initial view
            initialViewSetRef.current = true;
          }
        } catch (error) {
          console.error("Error fitting CVI bounds:", error);
        }
      }
    } catch (error) {
      console.error("Error adding CVI locations to map:", error);
    }
  }, [map, isMapReady, cviLocations]);

  // Add route paths
  useEffect(() => {
    if (!map || !isMapReady || !paths || paths.length === 0) return;

    try {
      const L = window.L;
      if (!L) return;

      // Clean up existing path lines
      pathLines.forEach((line) => {
        if (line && map) {
          map.removeLayer(line);
        }
      });

      console.log(`Adding ${paths.length} route paths to map`);

      // Create new path lines
      const newPathLines = paths
        .map((path) => {
          if (!path.points || path.points.length < 2) return null;

          // Create the path coordinates
          const pathCoords = path.points.map((point) => [
            point.latitude,
            point.longitude,
          ]);

          // Create the line with styling
          const line = L.polyline(pathCoords, {
            color: path.color || "#3B82F6",
            weight: 4,
            opacity: 0.7,
            lineCap: "round",
            lineJoin: "round",
            dashArray: path.dashed ? "10, 10" : null,
          });

          // Add info popup if route has a name
          if (path.name) {
            line.bindTooltip(path.name, { sticky: true });
          }

          // Add to map
          line.addTo(map);

          return line;
        })
        .filter(Boolean);

      setPathLines(newPathLines);
    } catch (error) {
      console.error("Error adding route paths to map:", error);
    }
  }, [map, isMapReady, paths]);

  // Handle wilaya selection change
  const handleWilayaChange = (e) => {
    setSelectedWilaya(e.target.value);
  };

  // Display loading state
  if (mapLoading) {
    return (
      <div className="bg-white rounded-lg shadow h-full flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-t-4 border-gray-200 rounded-full loader border-t-green-600 animate-spin"></div>
      </div>
    );
  }

  // Display error state
  if (mapError) {
    return (
      <div className="bg-white rounded-lg shadow h-full flex items-center justify-center">
        <div className="text-red-500 text-center p-4">
          <p className="font-bold">Erreur de chargement de la carte</p>
          <p>{mapError}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow h-full flex flex-col">
      <div className="border-b border-gray-200 p-4 flex flex-wrap justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">
          Carte des Zones et Points de Vente
        </h3>
        <div className="flex space-x-2 mt-2 sm:mt-0">
          {/* Wilaya dropdown for admin */}
          {role === "admin" && wilayaList.length > 0 && (
            <select
              value={selectedWilaya || ""}
              onChange={handleWilayaChange}
              className="pl-3 pr-10 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Sélectionner une wilaya</option>
              {wilayaList.map((wilaya) => (
                <option key={wilaya} value={wilaya}>
                  {wilaya}
                </option>
              ))}
            </select>
          )}

          {/* Display current wilaya for manager */}
          {role === "manager" && userWilaya && (
            <div className="px-3 py-2 text-sm bg-gray-100 rounded-md">
              Wilaya: {userWilaya}
            </div>
          )}

          <button
            onClick={() => window.location.reload()}
            className="px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Rafraîchir
          </button>
        </div>
      </div>
      <div className="p-4 flex-grow">
        <div
          id="map-container"
          ref={mapDivRef}
          className="w-full h-full rounded-lg"
          style={{ height: "100%", minHeight: "400px" }}
        />
      </div>
      <div className="border-t border-gray-200 p-3 text-xs text-gray-500 flex justify-between">
        <div>
          <span className="mr-4">
            <span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-1"></span>{" "}
            Point de vente
          </span>
          <span>
            <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-1"></span>{" "}
            Commercial
          </span>
        </div>
        <div>
          {processGeoJSONData && processGeoJSONData.zones
            ? processGeoJSONData.zones.length
            : 0}{" "}
          zones affichées
        </div>
      </div>
    </div>
  );
};

export default MapComponent;
