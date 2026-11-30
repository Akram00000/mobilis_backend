import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import RouteDetail from '../../components/routes/RouteDetail';

const RouteDetailPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [route, setRoute] = useState(null);
  const [error, setError] = useState(null);

  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: 'Itinéraires', href: '/routes' },
    { name: `Détail de l'itinéraire`, href: `/routes/${id}` },
  ];

  useEffect(() => {
    const fetchRoute = async () => {
      setLoading(true);
      setError(null);

      try {
        // In a real app, you would fetch data from the API
        // const response = await api.get(`/routes/${id}`);
        
        // Mock data for demonstration
        await new Promise(resolve => setTimeout(resolve, 800));

        const mockRoute = {
          id: parseInt(id),
          name: "Route Alger Centre",
          date: "2025-03-20",
          startTime: "09:00",
          estimatedTime: "5h 30min",
          distance: 24.5,
          status: "pending",
          progress: 0,
          description: "Visite des points de vente du centre d'Alger",
          createdAt: "2025-03-15",
          assignedTo: {
            id: 1,
            name: "Ahmed Boumlik"
          },
          salesPoints: [
            {
              id: 1,
              name: "Mobilis Alger Centre",
              address: "15 Rue Didouche Mourad, Alger",
              visited: false
            },
            {
              id: 2,
              name: "Mobilis Bab Ezzouar",
              address: "Centre Commercial, Bab Ezzouar, Alger",
              visited: false
            },
            {
              id: 3,
              name: "Mobilis Kouba",
              address: "12 Rue des Frères, Kouba, Alger",
              visited: false
            },
            {
              id: 4,
              name: "Mobilis Hydra",
              address: "45 Rue Mohamed Belouizdad, Hydra, Alger",
              visited: false
            },
            {
              id: 5,
              name: "Mobilis El Biar",
              address: "7 Boulevard Krim Belkacem, El Biar, Alger",
              visited: false
            }
          ]
        };

        setRoute(mockRoute);
      } catch (err) {
        setError("Erreur lors du chargement des données");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRoute();
  }, [id]);

  return (
    <div>
      <PageHeader
        title="Détail de l'itinéraire"
        subtitle="Information et points de vente de l'itinéraire"
        breadcrumbs={breadcrumbs}
      />
      <div className="mt-6">
        <RouteDetail 
          route={route} 
          loading={loading} 
        />
      </div>
    </div>
  );
};

export default RouteDetailPage;