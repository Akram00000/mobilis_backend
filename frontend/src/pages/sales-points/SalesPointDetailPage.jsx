import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import SalesPointDetail from "../../components/sales-points/SalesPointDetail";

const SalesPointDetailPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [salesPoint, setSalesPoint] = useState(null);
  const [error, setError] = useState(null);

  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: "Points de vente", href: "/sales-points" },
    { name: `Détail du point de vente`, href: `/sales-points/${id}` },
  ];

  useEffect(() => {
    setLoading(true);
    setSalesPoint(null);
    setError(null);

    const fetchSalesPoint = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken");

        if (!accessToken) {
          throw new Error("No access token found in localStorage");
        }

        console.log("Fetching PDV with ID:", id); 

        const response = await fetch("/GetOnePdv/", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/x-www-form-urlencoded", 
          },
          body: new URLSearchParams({ pdv: id }).toString(), 
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("API Response:", data); 

        // The response contains a single pdv object under data.pdv
        const pdv = data.pdv;
        if (!pdv) {
          throw new Error(`Sales point with ID ${id} not found`);
        }

        const mappedSalesPoint = {
          id: pdv.id,
          name: pdv.name,
          address: `${pdv.commune}, Alger`, // Consistent with SalesPointsPage
          phone: "023 12 34 56", // Hardcoded; replace with pdv.contact if available
          email: `pdv-${pdv.id}@mobilis.dz`, // Hardcoded
          registrationNumber: `RC-${pdv.id}-B-19`, // Hardcoded
          taxNumber: "NIF-98765432", 
          wilaya: "Alger", 
          commune: pdv.commune,
          status: pdv.status === 1 ? "active" : "inactive",
          type: pdv.type || "retail", // Use API data or fallback
          manager: pdv.manager || "Unknown",
          managerPhone: "0555 12 34 56", // Hardcoded
          zone: {
            id: pdv.zone,
            name: pdv.zone || "Non assigné",
          },
          latitude: pdv.latitude,
          longitude: pdv.longitude,
          createdAt: pdv.created_at,
          lastVisit: pdv.last_visit || "2025-03-15", // Use API data or fallback
          totalVisits: 87, // Hardcoded; update if API provides
          rating: 4, // Hardcoded
          visitFrequency: "weekly", // Hardcoded
          notes: `Point de vente situé à ${pdv.commune} avec coordonnées (${pdv.latitude}, ${pdv.longitude}).`,
          visits: [
            {
              id: 1,
              agent: { id: 1, name: "Ahmed Boumlik" },
              date: "2025-03-15",
              duration: 25,
              status: "completed",
              notes: "Visite de routine, tout est en ordre.",
            },
            {
              id: 2,
              agent: { id: 2, name: "Karim Benzarti" },
              date: "2025-03-01",
              duration: 20,
              status: "completed",
              notes: "Stock vérifié, commande effectuée.",
            },
            {
              id: 3,
              agent: { id: 1, name: "Ahmed Boumlik" },
              date: "2025-02-15",
              duration: 15,
              status: "completed",
              notes: "Formation du nouveau vendeur.",
            },
          ],
        };

        setSalesPoint(mappedSalesPoint);
        console.log("Fetched sales point:", mappedSalesPoint);
      } catch (err) {
        setError("Erreur lors du chargement des données: " + err.message);
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSalesPoint();
  }, [id]); // Re-fetch when id changes

  return (
    <div>
      <PageHeader
        title={salesPoint?.name || `Détail du point de vente`}
        subtitle="Informations détaillées du point de vente"
        breadcrumbs={breadcrumbs}
      />
      <div className="mt-6">
        <SalesPointDetail
          salesPoint={salesPoint}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
};

export default SalesPointDetailPage;