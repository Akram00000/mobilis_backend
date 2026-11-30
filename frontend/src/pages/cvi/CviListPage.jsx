import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import CviList from '../../components/cvi/CviList';

const CviListPage = () => {
  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: 'Commerciaux', href: '/cvi' },
  ];

  return (
    <div>
      <PageHeader
        title="Commerciaux Itinérants"
        subtitle="Gestion des commerciaux itinérants"
        breadcrumbs={breadcrumbs}
        actions={
          <Link
            to="/cvi/new"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Ajouter Commercial
          </Link>
        }
      />
      
      <div className="mt-6">
        <CviList />
      </div>
    </div>
  );
};

export default CviListPage;