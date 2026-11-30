// src/pages/dashboard/DashboardPage.jsx
import { useState, useEffect, useContext, useMemo } from "react";
import { AuthContext } from "../../context/AuthContext";
import StatCard from "../../components/dashboard/StatCard";
import PerformanceChart from "../../components/dashboard/PerformanceChart";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import MapComponent from "../../components/maps/MapComponent";
import {
  UsersIcon,
  MapPinIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  ChartBarIcon,
  ExclamationCircleIcon,
  CalendarIcon,
  MapIcon,
  UserCircleIcon,
  BuildingOfficeIcon,
} from "@heroicons/react/24/outline";
import useRealtime from "../../hooks/useRealtime";
import useApi from "../../hooks/useApi";

// Import our services
import api from "../../services/api";
import pdvService from "../../services/pdv";
import performanceService from "../../services/performance";
import coordinatesService from "../../services/coordinates";
import zoningService from "../../services/zoning";
import ZoneGenerator from "../../components/zones/ZoneGenerator";
import { Link, Navigate } from "react-router-dom";

const DashboardPage = () => {
  const { currentUser } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalCVIs: 0,
    activeCVIs: 0,
    totalSalesPoints: 0,
    visitedToday: 0,
    averageVisitTime: 0,
    totalZones: 0,
    pendingAssignments: 0,
    scheduledVisits: 0,
    upcomingDeadline: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [performanceData, setPerformanceData] = useState([]);
  const [zonesData, setZonesData] = useState([]);
  const [pdvsData, setPdvsData] = useState([]);
  const [managedWilayas, setManagedWilayas] = useState([]);
  const [pendingSchedules, setPendingSchedules] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const { cviLocations, recentActivities, alerts } = useRealtime();
  const { get } = useApi();
  const isAdmin = currentUser?.role === "admin";

  // Pagination state for PDVs to improve performance
  const [pdvPage, setPdvPage] = useState(1);
  const [pdvPageSize] = useState(100); // Adjust based on performance tests
  const [pdvTotal, setPdvTotal] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Fetch dashboard stats from the API
        const response = await api.get("/dashboardstats/");
        setDashboardStats(response);

        // Format performance chart data
        const chartData =
          performanceService.formatPerformanceForChart(response);
        setPerformanceData(chartData);

        // PDVs with pagination
        const pdvsResponse = await pdvService.getPaginatedPDVs(
          pdvPage,
          pdvPageSize
        );
        setPdvsData(pdvsResponse.data || []);
        setPdvTotal(pdvsResponse.total || 0);

        // Zones data
        // const geoJSONResponse = await zoningService.getGeoJSON(
        //   currentUser.role,
        //   currentUser.wilaya
        // );
        // const formattedZones = zoningService.formatZonesForMap(geoJSONResponse);
        // setZonesData(geoJSONResponse);

        const activeCVICount = cviLocations?.length || 0;

        // Update all stats using the dashboard stats API response
        setStats({
          totalCVIs: response.commerciaux_actifs?.total || 0,
          activeCVIs: response.commerciaux_actifs?.actifs_current_month || 0,
          totalSalesPoints: response.visited_pdv?.total_pdv || 0,
          visitedToday: response.pdv_visited?.visited_current_month || 0,
          averageVisitTime:
            response.average_visit_duration?.average_duration_current_month ||
            0,
          totalZones: response.zones_count || 0,
          completionRate:
            response.visited_pdv?.percentage_visited_current_month || 0,
          scheduledVisits:
            chartData.reduce((sum, item) => sum + item.visits, 0) || 0,
          upcomingDeadline: response.next_deadline
            ? new Date(response.next_deadline).toLocaleDateString("fr-FR")
            : "Aucune",
        });
      } catch (err) {
        setError("Erreur lors du chargement des données");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [pdvPage, pdvPageSize]);

  // Load more PDVs when needed (for infinite scrolling)
  const loadMorePDVs = () => {
    setPdvPage((prev) => prev + 1);
  };

  // Memoized PDVs data for map to improve performance
  const mapSalesPoints = useMemo(() => {
    // Limit the number of points shown on the map for performance
    const maxPointsToShow = 200;

    // If we have too many points, sample them
    if (pdvsData.length > maxPointsToShow) {
      // Sample every nth point
      const n = Math.ceil(pdvsData.length / maxPointsToShow);
      return pdvsData
        .filter((_, index) => index % n === 0)
        .map((pdv) => ({
          id: pdv.id,
          name: pdv.name || "PDV",
          latitude: pdv.latitude,
          longitude: pdv.longitude,
          city: pdv.commune,
        }));
    }

    // Otherwise, return all points
    return pdvsData.map((pdv) => ({
      id: pdv.id,
      name: pdv.name || "PDV",
      latitude: pdv.latitude,
      longitude: pdv.longitude,
      city: pdv.commune,
    }));
  }, [pdvsData]);

  // Get recent visits from dashboard stats
  const getRecentVisits = () => {
    if (
      !dashboardStats ||
      !dashboardStats.last_week_visits ||
      !dashboardStats.last_week_visits.visits
    ) {
      return [];
    }

    return dashboardStats.last_week_visits.visits.map((visit) => ({
      id: visit.id,
      type: "visit",
      user: visit.agent_email,
      time: new Date(visit.visit_time).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      salesPoint: visit.commune_name,
      status: "completed",
      duration: visit.duration ? `${visit.duration} min` : "N/A",
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-12 h-12 border-4 border-t-4 border-gray-200 rounded-full loader border-t-green-600 animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 m-4 text-red-700 bg-red-100 rounded-md">
        <div className="flex items-center">
          <ExclamationCircleIcon className="h-5 w-5 mr-2" />
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold text-gray-900">Tableau de bord</h1>
      <p className="mt-1 text-sm text-gray-500">
        Bienvenue, {currentUser?.name || "Utilisateur"} -
        {isAdmin
          ? "Aperçu de l'activité des commerciaux itinérants sur l'ensemble du système"
          : "Aperçu de l'activité des commerciaux itinérants dans vos wilayas"}
      </p>

      {/* Upcoming deadline alert */}
      <div className="mt-4 p-4 rounded-md bg-yellow-50 border border-yellow-200">
        <div className="flex">
          <div className="flex-shrink-0">
            <CalendarIcon
              className="h-5 w-5 text-yellow-600"
              aria-hidden="true"
            />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Prochaine échéance
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                Les planifications de visite doivent être complétées avant le{" "}
                {stats.upcomingDeadline}
              </p>
            </div>
            <div className="mt-4">
              <div className="-mx-2 -my-1.5 flex">
                <Link
                  to="/planning"
                  className="ml-3 rounded-md bg-yellow-100 px-2 py-1.5 text-sm font-medium text-yellow-800 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:ring-offset-2 focus:ring-offset-yellow-50"
                >
                  Voir les planifications
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats overview - using data from dashboardStats API */}
      <div className="grid grid-cols-1 gap-5 mt-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Commerciaux Actifs"
          value={dashboardStats?.commerciaux_actifs?.actifs_current_month || 0}
          total={dashboardStats?.commerciaux_actifs?.total || 0}
          icon={UsersIcon}
          color="blue"
          trend={dashboardStats?.commerciaux_actifs?.percentage_change || 0}
        />
        <StatCard
          title="Points de Vente Visités"
          value={dashboardStats?.pdv_visited?.visited_current_month || 0}
          total={dashboardStats?.pdv_visited?.total_pdv || 0}
          icon={MapPinIcon}
          color="green"
          trend={dashboardStats?.pdv_visited?.percentage_change || 0}
        />
        <StatCard
          title="Temps Moyen de Visite"
          value={
            dashboardStats?.average_visit_duration
              ?.average_duration_current_month || 0
          }
          unit="min"
          icon={ClockIcon}
          color="purple"
          trend={dashboardStats?.average_visit_duration?.percentage_change || 0}
        />
        <StatCard
          title="Taux de Couverture"
          value={
            dashboardStats?.visited_pdv?.percentage_visited_current_month || 0
          }
          unit="%"
          icon={MapIcon}
          color="yellow"
          trend={dashboardStats?.visited_pdv?.percentage_change || 0}
        />
      </div>

      {/* Manager-specific wilayas section */}
      {!isAdmin && managedWilayas.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Wilayas gérées
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {managedWilayas.map((wilaya) => (
              <div
                key={wilaya.id}
                className="bg-white rounded-lg shadow overflow-hidden"
              >
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-indigo-100 rounded-md p-3">
                      <BuildingOfficeIcon className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <h3 className="text-lg font-medium text-gray-900">
                        {wilaya.name}
                      </h3>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <span className="block text-2xl font-semibold text-gray-900">
                        {wilaya.zonesCount}
                      </span>
                      <span className="block text-sm text-gray-500">Zones</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-2xl font-semibold text-gray-900">
                        {wilaya.cvisCount}
                      </span>
                      <span className="block text-sm text-gray-500">CVIs</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-2xl font-semibold text-gray-900">
                        {wilaya.pdvCount}
                      </span>
                      <span className="block text-sm text-gray-500">PDVs</span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-5 py-3">
                  <div className="text-sm">
                    <a
                      href={`/wilayas/${wilaya.id}`}
                      className="font-medium text-indigo-600 hover:text-indigo-500"
                    >
                      Voir détails
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pending assignments section for managers */}
      {!isAdmin && pendingSchedules.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Planifications en attente
          </h2>
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <ul className="divide-y divide-gray-200">
              {pendingSchedules.map((schedule) => (
                <li
                  key={schedule.id}
                  className="px-4 py-4 sm:px-6 hover:bg-gray-50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <CalendarIcon className="h-8 w-8 text-gray-400" />
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-medium text-gray-900">
                          {schedule.zone}
                        </h4>
                        <p className="text-sm text-gray-500">
                          Échéance: {schedule.deadline}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          schedule.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {schedule.status === "pending"
                          ? "En attente"
                          : "Brouillon"}
                      </span>
                      <button className="ml-4 px-3 py-1 text-sm text-white bg-green-600 rounded-md hover:bg-green-700">
                        Planifier
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        <UserCircleIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                        {schedule.cviCount} CVIs à assigner
                      </p>
                      <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                        <MapPinIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                        {schedule.pdvCount} points de vente
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Charts and activity section */}
      <div className="grid grid-cols-1 gap-6 mt-8 lg:grid-cols-3">
        {/* Performance chart */}
        <div className="bg-white rounded-lg shadow lg:col-span-2">
          <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Performance des Visites
            </h3>
          </div>
          <div className="p-4">
            <PerformanceChart data={performanceData} />
          </div>
        </div>

        {/* Recent activity feed - now using API data */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-4 py-5 border-b border-gray-200 sm:px-6 flex justify-between items-center">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Activité Récente
            </h3>
            {alerts && alerts.length > 0 && (
              <div className="flex items-center text-red-600">
                <ExclamationCircleIcon className="h-5 w-5 mr-1" />
                <span className="text-sm font-medium">
                  {alerts.length} alerte{alerts.length > 1 ? "s" : ""}
                </span>
              </div>
            )}
          </div>
          <div className="p-4">
            <ActivityFeed
              activities={
                dashboardStats?.last_week_visits?.visits?.length > 0
                  ? getRecentVisits()
                  : recentActivities || []
              }
            />
          </div>
        </div>
      </div>

      {/* Admin-specific sections */}
      { (
        <div className="grid grid-cols-1 gap-6 mt-8 lg:grid-cols-2">
          {/* Manager Assignment */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
              <h3 className="text-lg font-medium leading-6 text-gray-900">
                Gestionnaires de Wilayas
              </h3>
            </div>
            <div className="p-4">
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg mb-4">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                      >
                        Gestionnaire
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Wilaya
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Zones
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        CVIs
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        Ahmed Mansouri
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        Alger
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        5
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        15
                      </td>
                    </tr>
                    <tr>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        Karim Benali
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        Oran
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        4
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        12
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="text-right">
                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                  Gérer les affectations
                </button>
              </div>
            </div>
          </div>

          {/* Zone Generation */}
          {/* <div className="bg-white rounded-lg shadow">
            <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
              <h3 className="text-lg font-medium leading-6 text-gray-900">
                Génération de Zones
              </h3>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                <p className="text-sm text-gray-600">
                  Générez des zones commerciales optimisées basées sur
                  l'algorithme de machine learning.
                </p>
                <div className="flex items-center">
                  <select className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md mr-4">
                    <option>Sélectionner une wilaya</option>
                    <option>Alger</option>
                    <option>Oran</option>
                    <option>Constantine</option>
                    <option>Blida</option>
                  </select>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                    Générer
                  </button>
                </div>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    Dernières générations
                  </h4>
                  <ul className="divide-y divide-gray-200">
                    <li className="py-3 flex justify-between text-sm">
                      <p className="text-gray-600">Alger (5 zones)</p>
                      <p className="text-gray-500">28/04/2025</p>
                    </li>
                    <li className="py-3 flex justify-between text-sm">
                      <p className="text-gray-600">Blida (3 zones)</p>
                      <p className="text-gray-500">24/04/2025</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div> */}
          <div className="bg-white rounded-lg shadow col-span-2">
            <ZoneGenerator
              onZonesGenerated={(result) => {
                // Refresh zones data after generation
                if (result && result.success) {
                  // You could trigger a refresh of your zones data here
                  // For example, if you have a fetchZonesData function:
                  // fetchZonesData();
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Map section - Virtualized/optimized for performance */}
      <div className="mt-8">
        <div className="bg-white rounded-lg shadow">
          <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Carte en Temps Réel
            </h3>
          </div>
          <div className="p-4">
            <div style={{ height: "32rem" }}>
              {" "}
              {/* Custom height using inline style */}
              <MapComponent
                salesPoints={mapSalesPoints}
                zones={zonesData}
                paths={[]}
                role={currentUser.role}
                userWilaya={currentUser.wilaya}
              />
            </div>
            <div className="mt-4 text-right">
              <a
                href="/map"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                Voir la carte complète
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Load more data indicator/button */}
      {pdvTotal > pdvsData.length && (
        <div className="mt-4 flex justify-center">
          <button
            onClick={loadMorePDVs}
            className="px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Charger plus de données
          </button>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
