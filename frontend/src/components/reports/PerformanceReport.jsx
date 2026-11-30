import { useState, useEffect } from 'react';
import { ChartBarIcon } from '@heroicons/react/24/outline';
import PerformanceChart from '../dashboard/PerformanceChart';
import performanceService from '../../services/performance';

const PerformanceReport = ({ dateRange }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [performanceData, setPerformanceData] = useState([]);
  const [stats, setStats] = useState({
    totalVisits: 0,
    targetVisits: 0,
    completionRate: 0,
    averagePerformance: 0,
    topPerformer: 'N/A',
    topPerformerRate: 0,
  });
  const [agentData, setAgentData] = useState([]);

  useEffect(() => {
    const fetchReportData = async () => {
      setLoading(true);
      setError(null);

      try {
        const apiData = await performanceService.getGlobalPerformancePDV(
          dateRange.from,
          dateRange.to
        );

        // Format chart data
        const formattedChartData =
          apiData.users_performance && apiData.users_performance.length > 0
            ? [
                {
                  month: 'Selected Period',
                  visits: apiData.users_performance.reduce(
                    (sum, user) => sum + user.visited_number,
                    0
                  ),
                  target: apiData.users_performance.reduce(
                    (sum, user) => sum + user.objective,
                    0
                  ),
                },
              ]
            : [];
        setPerformanceData(formattedChartData);

        // Calculate stats
        const totalVisits =
          apiData.users_performance?.reduce(
            (sum, user) => sum + user.visited_number,
            0
          ) || 0;
        const targetVisits =
          apiData.users_performance?.reduce(
            (sum, user) => sum + user.objective,
            0
          ) || 0;
        const completionRate = apiData.percentage_visit || 0;
        const averagePerformance =
          apiData.users_performance?.length > 0
            ? apiData.users_performance.reduce(
                (sum, user) => sum + user.performance,
                0
              ) / apiData.users_performance.length
            : 0;

        // Find top performer
        const topPerformer =
          apiData.users_performance && apiData.users_performance.length > 0
            ? apiData.users_performance.reduce(
                (prev, current) =>
                  prev.performance > current.performance ? prev : current,
                { performance: 0, first_name: 'N/A', last_name: '' }
              )
            : { first_name: 'N/A', last_name: '', performance: 0 };

        setStats({
          totalVisits,
          targetVisits,
          completionRate,
          averagePerformance,
          topPerformer: `${topPerformer.first_name} ${topPerformer.last_name}`.trim() || 'N/A',
          topPerformerRate: topPerformer.performance,
        });

        // Set agent data for table
        setAgentData(apiData.users_performance || []);
      } catch (err) {
        setError('Erreur lors du chargement des données');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, [dateRange]);

  // Handle no data case
  const hasData = agentData.length > 0 && stats.totalVisits > 0;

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

  if (!hasData) {
    return (
      <div className="p-4 m-4 text-gray-700 bg-gray-100 rounded-md">
        <p>Aucune donnée disponible pour la période sélectionnée.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900">Performance Globale</h3>
        <p className="mt-1 text-sm text-gray-500">
          Période: du {new Date(dateRange.from).toLocaleDateString()} au{' '}
          {new Date(dateRange.to).toLocaleDateString()}
        </p>
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-1 gap-5 mb-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <ChartBarIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 flex-1 min-w-0">
                <dl>
                  <dt className="text-xs font-medium text-gray-500 truncate">
                    Taux de Performance
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-xl font-semibold text-gray-900">
                      {stats.averagePerformance.toFixed(1)}%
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
                <ChartBarIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 flex-1 min-w-0">
                <dl>
                  <dt className="text-xs font-medium text-gray-500 truncate">
                    Taux de Complétion
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-xl font-semibold text-gray-900">
                      {stats.completionRate.toFixed(1)}%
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
                <ChartBarIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5 flex-1 min-w-0">
                <dl>
                  <dt className="text-xs font-medium text-gray-500 truncate">
                    Meilleur Performeur
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-lg font-semibold text-gray-900">
                      {stats.topPerformer}
                    </div>
                    <div className="ml-2 text-sm text-gray-500">
                      {stats.topPerformerRate.toFixed(1)}%
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-4 mb-6">
        <h4 className="text-lg font-medium text-gray-900 mb-4">
          Performance Mensuelle
        </h4>
        <div className="h-80">
          <PerformanceChart data={performanceData} />
        </div>
      </div>

      {/* Performance by agent table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Performance par Commercial
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Commercial
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Visites Réalisées
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Objectif
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Performance
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {agentData.map((agent) => {
                const displayName = `${agent.first_name || ''} ${agent.last_name || ''}`.trim() || 'Agent Inconnu';
                const initials = displayName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2) || 'AI';

                return (
                  <tr key={agent.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center text-white font-medium">
                          {initials}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {displayName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {agent.visited_number}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {agent.objective}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2.5 mr-2">
                          <div
                            className={`h-2.5 rounded-full ${
                              agent.performance >= 80
                                ? 'bg-green-600'
                                : agent.performance >= 50
                                ? 'bg-yellow-600'
                                : 'bg-red-600'
                            }`}
                            style={{ width: `${Math.min(agent.performance, 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-900 font-medium">
                          {agent.performance.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PerformanceReport;