import { useCallback, useEffect, useRef, useState } from "react";

const POLL_MS = 15000;

/**
 * Live positions of the sales agents, refreshed from /api/GetCoordinates/ every 15 seconds.
 * (The first version listened to an external WebSocket server; polling the project's own API
 * keeps the same interface without depending on another service.)
 */
const useRealtime = () => {
  const [cviLocations, setCviLocations] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [alerts] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const timer = useRef(null);

  const refreshCoordinates = useCallback(async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || "/api"}/GetCoordinates/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const rows = data.coordinates || [];
      setCviLocations(
        rows.map((c) => ({
          id: c.user,
          name: c.name,
          status: c.status,
          zone: c.zone,
          currentTask: c.task,
          lastUpdate: new Date(c.created_at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
          location: { latitude: c.latitude, longitude: c.longitude },
        }))
      );
      setRecentActivities(
        (data.activities || []).map((a) => ({
          id: a.id,
          type: "visit",
          user: a.agent,
          description: `${a.agent} a visité ${a.pdv}`,
          time: new Date(a.time).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        }))
      );
      setConnectionStatus("connected");
    } catch (e) {
      console.warn("Could not refresh agent positions", e);
      setConnectionStatus("disconnected");
    }
  }, []);

  useEffect(() => {
    refreshCoordinates();
    timer.current = setInterval(refreshCoordinates, POLL_MS);
    return () => clearInterval(timer.current);
  }, [refreshCoordinates]);

  return { cviLocations, recentActivities, alerts, connectionStatus, reconnect: refreshCoordinates, refreshCoordinates };
};

export default useRealtime;
