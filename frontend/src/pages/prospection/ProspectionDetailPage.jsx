import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import ProspectionDetail from '../../components/prospection/ProspectionDetail';

const ProspectionDetailPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [prospection, setProspection] = useState(null);
  const [error, setError] = useState(null);

  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: 'Prospection', href: '/prospection' },
    { name: `Détail du Prospect`, href: `/prospection/${id}` },
  ];

  useEffect(() => {
    const fetchProspection = async () => {
      setLoading(true);
      setError(null);

      try {
        // In a real app, you would fetch data from the API
        // const response = await api.get(`/prospection/${id}`);
        
        // Mock data for demonstration
        await new Promise(resolve => setTimeout(resolve, 800));

        const mockProspection = {
          id: parseInt(id),
          name: "Nouveau PDV Bab Ezzouar",
          address: "15 Rue des Trois Frères Bouadou, Bab Ezzouar, Alger",
          phone: "0555123456",
          email: "contact@pdv-babezzouar.dz",
          location: {
            latitude: 36.7222,
            longitude: 3.1816,
          },
          status: "pending",
          type: "retail",
          registrationNumber: "RC-16854-B-21",
          taxNumber: "NIF-19854621",
          createdAt: "2025-02-15T14:30:00",
          createdBy: {
            id: 1,
            name: "Ahmed Boumlik",
          },
          contactPerson: "Mohamed Belhadj",
          contactPosition: "Gérant",
          potentialValue: 4,
          wilaya: "Alger",
          commune: "Bab Ezzouar",
          notes:
            "PDV avec potentiel élevé, bonne localisation à proximité du centre commercial. Le gérant est très intéressé par nos produits et services.",
          visitsCount: 2,
          lastVisit: "2025-03-10T09:15:00",
          followUpDate: "2025-03-25",
          history: [
            {
              id: 1,
              date: "2025-02-15T14:30:00",
              user: "Ahmed Boumlik",
              action: "create",
              notes: "Création du prospect suite à la visite initiale.",
            },
            {
              id: 2,
              date: "2025-03-01T10:45:00",
              user: "Ahmed Boumlik",
              action: "visit",
              notes:
                "Première visite de suivi. Présentation détaillée des produits, intérêt marqué.",
            },
            {
              id: 3,
              date: "2025-03-10T09:15:00",
              user: "Karim Benzarti",
              action: "visit",
              notes:
                "Deuxième visite. Discussion des conditions commerciales et du processus d'intégration.",
            },
          ],
        };

        setProspection(mockProspection);
      } catch (err) {
        setError("Erreur lors du chargement des données");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProspection();
  }, [id]);

  return (
    <div>
      <PageHeader
        title="Détail du Prospect"
        subtitle="Détails et suivi du point de vente en prospection"
        breadcrumbs={breadcrumbs}
      />
      <div className="mt-6">
        <ProspectionDetail 
          route={prospection} 
          loading={loading} 
        />
      </div>
    </div>
  );
};

export default ProspectionDetailPage;