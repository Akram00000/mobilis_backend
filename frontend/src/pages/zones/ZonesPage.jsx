import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import ZoneList from '../../components/zones/ZoneList';

const ZonesPage = () => {
  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: 'Zones', href: '/zones' },
  ];

  return (
    <div>
      <PageHeader
        title="Gestion des Zones Commerciales"
        subtitle="Découpage et affectation des zones aux commerciaux"
        breadcrumbs={breadcrumbs}
        actions={
          <Link
            to="/zones/new"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Créer une Zone
          </Link>
        }
      />
      
      <div className="mt-6">
        <ZoneList />
      </div>
    </div>
  );
};

export default ZonesPage;