import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import ProspectionList from '../../components/prospection/ProspectionList';

const ProspectionPage = () => {
  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: 'Prospection', href: '/prospection' },
  ];

  return (
    <div>
      <PageHeader
        title="Gestion des Prospects"
        subtitle="Suivi des points de vente en prospection"
        breadcrumbs={breadcrumbs}
        actions={
          <Link
            to="/prospection/new"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Ajouter Prospect
          </Link>
        }
      />
      
      <div className="mt-6">
        <ProspectionList />
      </div>
    </div>
  );
};

export default ProspectionPage;