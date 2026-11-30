import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, ArrowTrendingUpIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const ProspectionReport = ({ dateRange }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [prospectionData, setProspectionData] = useState([]);
  const [stats, setStats] = useState({
    totalProspections: 0,
    convertedCount: 0,
    conversionRate: 0,
    averageFollowUps: 0,
    topProspector: '',
    topProspectorCount: 0
  });

  useEffect(() => {
    const fetchReportData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock prospection data
        const mockProspectionData = [
          {
            id: 1,
            name: "Nouveau PDV Bab Ezzouar",
            location: "Bab Ezzouar, Alger",
            agent: "Ahmed Boumlik",
            createdAt: "2025-02-15",
            status: "converted",
            followUps: 3,
            conversionDate: "2025-03-10",
            potentialValue: 4
          },
          {
            id: 2,
            name: "Librairie El Fadjer",
            location: "Centre Ville, Oran",
            agent: "Karim Benzarti",
            createdAt: "2025-02-10",
            status: "in_progress",
            followUps: 2,
            potentialValue: 3
          },
          {
            id: 3,
            name: "Électronique Moderne",
            location: "Sidi M'Hamed, Alger",
            agent: "Leila Bouaziz",
            createdAt: "2025-01-25",
            status: "converted",
            followUps: 4,
            conversionDate: "2025-03-05",
            potentialValue: 5
          },
          {
            id: 4,
            name: "Épicerie El Amel",
            location: "Constantine",
            agent: "Sofiane Feghouli",
            createdAt: "2025-01-15",
            status: "in_progress",
            followUps: 2,
            potentialValue: 2
          },
          {
            id: 5,
            name: "Café Télécom",
            location: "Hydra, Alger",
            agent: "Ahmed Boumlik",
            createdAt: "2025-01-10",
            status: "abandoned",
            followUps: 1,
            potentialValue: 3
          },
          {
            id: 6,
            name: "Tabac Presse Boufarik",
            location: "Boufarik, Blida",
            agent: "Karim Benzarti",
            createdAt: "2025-02-25",
            status: "converted",
            followUps: 2,
            conversionDate: "2025-03-15",
            potentialValue: 3
          }
        ];
        
        // Mock stats data
        const mockStats = {
          totalProspections: 254,
          convertedCount: 87,
          conversionRate: 34.2,
          averageFollowUps: 2.5,
          topProspector: 'Ahmed Boumlik with a very long name that needs truncation',
          topProspectorCount: 47
        };
        
        setProspectionData(mockProspectionData);
        setStats(mockStats);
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

  // Tooltip component with fixed positioning
  const Tooltip = ({ content, children }) => (
    <div className="relative group">
      {children}
      <div className="absolute invisible group-hover:visible z-50 top-[-2.5rem] left-1/2 transform -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-800 rounded whitespace-nowrap pointer-events-none">
        {content}
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900">
          Rapport de Prospection
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Période: du {new Date(dateRange.from).toLocaleDateString()} au{" "}
          {new Date(dateRange.to).toLocaleDateString()}
        </p>
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-1 gap-5 mb-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Prospections Card */}
        <div className="bg-white overflow-visible shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-md p-3">
                <MagnifyingGlassIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5 min-w-0">
                <dl>
                  <Tooltip content="Total Prospections">
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Total Prospections
                    </dt>
                  </Tooltip>
                  <dd>
                    <div className="text-2xl font-semibold text-gray-900">
                      {stats.totalProspections}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* PDV Convertis Card */}
        <div className="bg-white overflow-visible shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 min-w-0">
                <dl>
                  <Tooltip content="PDV Convertis">
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      PDV Convertis
                    </dt>
                  </Tooltip>
                  <dd>
                    <div className="text-2xl font-semibold text-gray-900">
                      {stats.convertedCount}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Taux de Conversion Card */}
        <div className="bg-white overflow-visible shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                <ArrowTrendingUpIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 min-w-0">
                <dl>
                  <Tooltip content="Taux de Conversion">
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Taux de Conversion
                    </dt>
                  </Tooltip>
                  <dd>
                    <div className="text-2xl font-semibold text-gray-900">
                      {stats.conversionRate}%
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Meilleur Prospecteur Card */}
        <div className="bg-white overflow-visible shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                <MagnifyingGlassIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-5 min-w-0">
                <dl>
                  <Tooltip content="Meilleur Prospecteur">
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Meilleur Prospecteur
                    </dt>
                  </Tooltip>
                  <dd className="flex items-baseline">
                    <Tooltip content={stats.topProspector}>
                      <div className="text-lg font-semibold text-gray-900 truncate max-w-[120px]">
                        {stats.topProspector}
                      </div>
                    </Tooltip>
                    <div className="ml-2 text-sm text-gray-500 whitespace-nowrap">
                      ({stats.topProspectorCount})
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conversion chart */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6 mb-6">
        <h4 className="text-lg font-medium text-gray-900 mb-4">
          Progression de Conversion
        </h4>
        <div className="relative pt-1">
          <div className="flex mb-2 items-center justify-between">
            <div>
              <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-green-600 bg-green-200">
                Taux de Conversion
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs font-semibold inline-block text-green-600">
                {stats.conversionRate}%
              </span>
            </div>
          </div>
          <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-green-200">
            <div
              style={{ width: `${stats.conversionRate}%` }}
              className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-green-500"
            ></div>
          </div>
          <div className="grid grid-cols-4 text-center">
            <div className="text-xs text-gray-500">0%</div>
            <div className="text-xs text-gray-500">25%</div>
            <div className="text-xs text-gray-500">50%</div>
            <div className="text-xs text-gray-500">75%</div>
          </div>
        </div>
      </div>

      {/* Prospection table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Détail des Prospections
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
                  Date de Création
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Potentiel
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Visites
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {prospectionData.map((prospect) => (
                <tr key={prospect.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Tooltip content={prospect.name}>
                      <div className="text-sm font-medium text-gray-900 truncate max-w-[180px]">
                        {prospect.name}
                      </div>
                    </Tooltip>
                    <Tooltip content={prospect.location}>
                      <div className="text-sm text-gray-500 truncate max-w-[180px]">
                        {prospect.location}
                      </div>
                    </Tooltip>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-medium">
                        {prospect.agent.charAt(0)}
                      </div>
                      <Tooltip content={prospect.agent}>
                        <div className="ml-3 text-sm font-medium text-gray-900 truncate max-w-[120px]">
                          {prospect.agent}
                        </div>
                      </Tooltip>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(prospect.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`h-5 w-5 ${
                            i < prospect.potentialValue
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {prospect.followUps}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        prospect.status === "converted"
                          ? "bg-green-100 text-green-800"
                          : prospect.status === "abandoned"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {prospect.status === "converted"
                        ? "Converti"
                        : prospect.status === "abandoned"
                        ? "Abandonné"
                        : "En cours"}
                    </span>
                    {prospect.status === "converted" &&
                      prospect.conversionDate && (
                        <div className="text-xs text-gray-500 mt-1">
                          le{" "}
                          {new Date(
                            prospect.conversionDate
                          ).toLocaleDateString()}
                        </div>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 sm:px-6">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-700">
              Affichage de <span className="font-medium">1</span> à{" "}
              <span className="font-medium">{prospectionData.length}</span> sur{" "}
              <span className="font-medium">{stats.totalProspections}</span>{" "}
              prospections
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

export default ProspectionReport;