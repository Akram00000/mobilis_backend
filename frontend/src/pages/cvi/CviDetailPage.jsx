import { useParams } from 'react-router-dom';
import CviDetail from '../../components/cvi/CviDetail';
import PageHeader from '../../components/common/PageHeader';

const CviDetailPage = () => {
  const { id } = useParams();
  
  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: 'Commerciaux', href: '/cvi' },
    { name: `Détail du Commercial`, href: `/cvi/${id}` },
  ];

  return (
    <div>
      <PageHeader
        title="Détail du Commercial"
        subtitle="Détails et activités du commercial"
        breadcrumbs={breadcrumbs}
      />
      <div className="mt-6">
        <CviDetail />
      </div>
    </div>
  );
};

export default CviDetailPage;