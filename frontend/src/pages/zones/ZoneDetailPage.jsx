import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import ZoneDetail from "../../components/zones/ZoneDetail";

const ZoneDetailPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [zone, setZone] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: "Zones", href: "/zones" },
    { name: `Détails de la Zone`, href: `/zones/${id}` },
  ];

  useEffect(() => {
    // Reset state when ID changes
    setLoading(true);
    setZone(null);
    setError(null);

    const fetchZone = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await fetch(`/api/zones/${id}/`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `Erreur ${res.status}`);
        const z = data.zone;
        const pdvs = z.pdvs || [];
        const lats = pdvs.map((p) => p.latitude);
        const lngs = pdvs.map((p) => p.longitude);
        const agentName = z.agent ? `${z.agent.first_name} ${z.agent.last_name}` : null;
        const fmtMinutes = (m) => (m == null ? "—" : `${Math.floor(m / 60)} h ${Math.round(m % 60)} min`);

        setZone({
          id: z.id,
          name: z.name,
          wilaya: z.wilaya,
          communes: (z.communes || []).map((c) => (typeof c === "string" ? c : c.name || c.commune || "")),
          pdvCount: z.pdv_count,
          commercialCount: z.agent ? 1 : 0,
          areaSize: z.area ? `${(z.area * 9000).toFixed(1)} km²` : "—",
          status: z.agent ? "active" : "inactive",
          createdAt: z.created_at,
          createdBy: { id: 0, name: "Moteur de zonage" },
          assignedCommercials: z.agent ? [{ id: z.agent.id, name: agentName, visitsCount: z.visits_30d }] : [],
          pdvDensity: z.density,
          averageVisitDuration: z.avg_visit_duration ? `${z.avg_visit_duration} minutes` : "—",
          coverageRate: z.coverage_rate == null ? "—" : `${z.coverage_rate}%`,
          notes: `Charge de travail estimée : ${fmtMinutes(z.workload_minutes)} · distance de tournée : ${
            z.travel_distance_km ? z.travel_distance_km.toFixed(1) : "—"
          } km · ${z.active_pdv} PDV actifs sur ${z.pdv_count}.`,
          history: [
            { id: 1, date: z.created_at, user: "Moteur de zonage", action: "create",
              notes: `Zone générée avec ${z.pdv_count} PDV.` },
            ...(z.agent ? [{ id: 2, date: z.created_at, user: agentName, action: "assign", notes: `Affectée à ${agentName}.` }] : []),
          ],
          mapData: {
            center: { lat: lats.reduce((a, b) => a + b, 0) / (lats.length || 1), lng: lngs.reduce((a, b) => a + b, 0) / (lngs.length || 1) },
            bounds: { north: Math.max(...lats), south: Math.min(...lats), east: Math.max(...lngs), west: Math.min(...lngs) },
            pdvLocations: pdvs.map((p) => ({ id: p.id, lat: p.latitude, lng: p.longitude, name: p.name })),
          },
        });
      } catch (err) {
        setError("Erreur lors du chargement des données");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchZone();
  }, [id]); // Make sure id is in the dependency array

  return (
    <div>
      <PageHeader
        title={zone ? zone.name : "Détails de la zone"}
        subtitle="Informations et suivi de la zone commerciale"
        breadcrumbs={breadcrumbs}
      />
      <div className="mt-6">
        <ZoneDetail zone={zone} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default ZoneDetailPage;
