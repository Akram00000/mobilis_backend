import { useContext, useEffect, useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import MapComponent from '../../components/maps/MapComponent';
import { AuthContext } from '../../context/AuthContext';
import pdvService from '../../services/pdv';

/** Live map: zones from the latest zoning run, points of sale and agents' last positions. */
const CviMapPage = () => {
  const { currentUser } = useContext(AuthContext);
  const [salesPoints, setSalesPoints] = useState([]);

  const breadcrumbs = [{ name: 'Carte en temps réel', href: '/map' }];

  useEffect(() => {
    pdvService.getAllPDVs().then((pdvs) =>
      setSalesPoints(
        pdvs.map((p) => ({ id: p.id, name: p.name, latitude: p.latitude, longitude: p.longitude, city: p.commune }))
      )
    );
  }, []);

  return (
    <div>
      <PageHeader title="Carte en Temps Réel" subtitle="Suivi des commerciaux et points de vente" breadcrumbs={breadcrumbs} />
      <div className="mt-6 h-[calc(100vh-220px)]">
        <MapComponent salesPoints={salesPoints} role={currentUser?.role} userWilaya={currentUser?.wilaya} />
      </div>
    </div>
  );
};

export default CviMapPage;
