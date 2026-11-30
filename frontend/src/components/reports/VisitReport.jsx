import { useState, useEffect } from 'react';
import { MapPinIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';

const VisitReport = ({ dateRange }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visitData, setVisitData] = useState([]);
  const [stats, setStats] = useState({
    totalVisits: 0,
    averageDuration: 0,
    completionRate: 0,
    mostVisitedSalesPoint: '',
    mostVisitsCount: 0
  });

  useEffect(() => {
    const fetchReportData = async () => {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem("accessToken");
        const fromDate = dateRange.from || '2025-01-01';
        const toDate = dateRange.to || '2025-12-01';

        const response = await fetch(
          `/api/getVisitPerformance/?from=${fromDate}&to=${toDate}`,
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch visit data');
        }

        const data = await response.json();

        if (data.message !== 'success') {
          throw new Error('API response not successful');
        }

        // Transform visits to expected format
        const transformedVisits = (data.details || []).map(visit => ({
          id: visit.id,
          salesPoint: visit.pdv || 'N/A',  // your API returns 'pdv' field for point of sale id
          address: '', // API does not provide address, keep empty or fetch separately
          agent: visit.user_name || 'Unknown',
          date: visit.visit_time,
          time: new Date(visit.visit_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          duration: visit.duration || 0,
          status: visit.status === 'finished' ? 'completed' : visit.status, // map 'finished' to 'completed'
          notes: visit.cancel_proof || ''
        }));

        // Calculate most visited sales point (simple count)
        const salesPointCount = {};
        transformedVisits.forEach(v => {
          salesPointCount[v.salesPoint] = (salesPointCount[v.salesPoint] || 0) + 1;
        });
        let mostVisitedSalesPoint = '';
        let mostVisitsCount = 0;
        Object.entries(salesPointCount).forEach(([key, count]) => {
          if (count > mostVisitsCount) {
            mostVisitsCount = count;
            mostVisitedSalesPoint = key;
          }
        });

        // Calculate completion rate as a percentage
        // Your API returns finish_rate as count of finished visits, convert to percentage:
        const completionRate = data.total_visits > 0 ? (data.finish_rate / data.total_visits) * 100 : 0;

        const calculatedStats = {
          totalVisits: data.total_visits || 0,
          averageDuration: data.mean_time || 0,
          completionRate: Math.round(completionRate), // round for display
          mostVisitedSalesPoint,
          mostVisitsCount
        };

        setVisitData(transformedVisits);
        setStats(calculatedStats);
      } catch (err) {
        setError('Erreur lors du chargement des données');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, [dateRange]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-t-4 border-gray-200 rounded-full loader border-t-green-600 animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 m-4 text-red-700 bg-red-100 rounded-md">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900">Rapport des Visites</h3>
        <p className="mt-1 text-sm text-gray-500">
          Période: du {new Date(dateRange.from).toLocaleDateString()} au {new Date(dateRange.to).toLocaleDateString()}
        </p>
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-1 gap-5 mb-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <MapPinIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 flex-1 min-w-0">
                <dl>
                  <dt className="text-xs font-medium text-gray-500 truncate">
                    Total des Visites
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-xl font-semibold text-gray-900">
                      {stats.totalVisits}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                <ClockIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 flex-1 min-w-0">
                <dl>
                  <dt className="text-xs font-medium text-gray-500 truncate">
                    Durée Moyenne
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-xl font-semibold text-gray-900">
                      {stats.averageDuration} min
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-md p-3">
                <UserIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5 flex-1 min-w-0">
                <dl>
                  <dt className="text-xs font-medium text-gray-500 truncate">
                    Taux de Réalisation
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-xl font-semibold text-gray-900">
                      {stats.completionRate}%
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visit details table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Détail des Visites
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Point de Vente
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Commercial
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Heure
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durée
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="fabricant-white divide-y divide-gray-200">
              {visitData.map((visit) => (
                <tr key={visit.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{visit.salesPoint}</div>
                    <div className="text-sm text-gray-500">{visit.address}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center text-white font-medium">
                        {visit.agent.charAt(0)}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{visit.agent}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{new Date(visit.date).toLocaleDateString()}</div>
                    <div className="text-sm text-gray-500">{visit.time}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {visit.duration} min
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      visit.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : visit.status === 'cancelled'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {visit.status === 'completed' ? 'Terminée' :
                        visit.status === 'cancelled' ? 'Annulée' : 'En attente'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 sm:px-6">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-700">
              Affichage de <span className="font-medium">1</span> à <span className="font-medium">{visitData.length}</span> sur <span className="font-medium">{stats.totalVisits}</span> visites
            </div>
            <div>
              <button className="px-3 py-1 border border-gray-300 bg-white text-gray-500 text-sm rounded-md hover:bg-gray-50">
                Voir plus
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitReport;
