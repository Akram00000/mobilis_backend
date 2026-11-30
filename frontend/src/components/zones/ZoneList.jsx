import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  PlusIcon,
  FunnelIcon,
  ArrowPathIcon,
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
  BarsArrowUpIcon,
  EllipsisVerticalIcon,
  MapPinIcon,
  UsersIcon,
  BuildingStorefrontIcon,
} from "@heroicons/react/24/outline";
import StatusBadge from "../common/StatusBadge";
import useApi from "../../hooks/useApi";

const ZoneList = () => {
  const navigate = useNavigate();
  const { get, loading, error } = useApi();
  const [zones, setZones] = useState([]);
  const [filteredZones, setFilteredZones] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterWilaya, setFilterWilaya] = useState("all");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "desc",
  });

  useEffect(() => {
    const fetchZones = async () => {
      try {
        const data = await get("/zones/");
        setZones(
          (data.zones || []).map((z) => ({
            id: z.id,
            name: z.name,
            wilaya: z.wilaya,
            pdvCount: z.pdv_count,
            commercialCount: z.agent ? 1 : 0,
            agentName: z.agent ? `${z.agent.first_name} ${z.agent.last_name}` : null,
            status: z.agent ? "active" : "inactive",
            createdAt: z.created_at,
            coverageRate: z.coverage_rate == null ? "—" : `${z.coverage_rate}%`,
            pdvDensity: z.density,
            workload: z.workload_minutes,
          }))
        );
      } catch (err) {
        console.error("Error fetching zones:", err);
      }
    };

    fetchZones();
  }, [get]);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...zones];

    // Apply status filter
    if (filterStatus !== "all") {
      result = result.filter((zone) => zone.status === filterStatus);
    }

    // Apply wilaya filter
    if (filterWilaya !== "all") {
      result = result.filter((zone) => zone.wilaya === filterWilaya);
    }

    // Apply search term
    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      result = result.filter(
        (zone) =>
          zone.name.toLowerCase().includes(lowerCaseSearchTerm) ||
          zone.wilaya.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }

    // Apply sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    setFilteredZones(result);
  }, [zones, searchTerm, filterStatus, filterWilaya, sortConfig]);

  // Get list of unique wilayas for filter
  const wilayas = ["all", ...new Set(zones.map((zone) => zone.wilaya))];

  // Handle sort
  const handleSort = (key) => {
    setSortConfig((prevSortConfig) => ({
      key,
      direction:
        prevSortConfig.key === key && prevSortConfig.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  if (loading && zones.length === 0) {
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
    <div className="bg-white shadow rounded-lg">
      {/* Header */}
      <div className="px-4 py-5 border-b border-gray-200 sm:px-6 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            Liste des Zones Commerciales
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Découpage et affectation des zones aux commerciaux
          </p>
        </div>
        <Link
          to="/zones/new"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Créer une Zone
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Search */}
          <div className="w-full md:w-auto">
            <div className="relative">
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Status filter */}
            <div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">En révision</option>
              </select>
            </div>

            {/* Wilaya filter */}
            <div>
              <select
                value={filterWilaya}
                onChange={(e) => setFilterWilaya(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
              >
                <option value="all">Toutes les wilayas</option>
                {wilayas
                  .filter((wilaya) => wilaya !== "all")
                  .map((wilaya) => (
                    <option key={wilaya} value={wilaya}>
                      {wilaya}
                    </option>
                  ))}
              </select>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                className="inline-flex items-center p-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                title="Plus de filtres"
              >
                <FunnelIcon className="h-5 w-5" />
              </button>
              <button
                className="inline-flex items-center p-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                title="Actualiser"
              >
                <ArrowPathIcon className="h-5 w-5" />
              </button>
              <button
                className="inline-flex items-center p-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                title="Exporter"
              >
                <ArrowDownTrayIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Zones list */}
      <ul className="divide-y divide-gray-200">
        {filteredZones.length === 0 ? (
          <li className="px-4 py-5 sm:px-6 text-center text-gray-500">
            Aucune zone trouvée.
          </li>
        ) : (
          filteredZones.map((zone) => (
            <li
              key={zone.id}
              className="px-4 py-4 sm:px-6 hover:bg-gray-50 cursor-pointer"
              onClick={() => navigate(`/zones/${zone.id}`)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-md bg-blue-100 flex items-center justify-center text-blue-700 font-medium">
                      <MapPinIcon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                      {zone.name}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">{zone.wilaya}</span>
                      <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">
                        {zone.pdvDensity === "high"
                          ? "Forte densité"
                          : zone.pdvDensity === "medium"
                          ? "Densité moyenne"
                          : "Faible densité"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <StatusBadge status={zone.status} />
                  <button className="ml-2 text-gray-400 hover:text-gray-500">
                    <EllipsisVerticalIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="mt-2 sm:flex sm:justify-between">
                <div className="sm:flex">
                  <div className="flex items-center text-sm text-gray-500">
                    <BuildingStorefrontIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                    {zone.pdvCount} PDV
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                    <UsersIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                    {zone.commercialCount} commercial
                    {zone.commercialCount > 1 ? "aux" : ""}
                  </div>
                </div>
                <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                  <div className="mr-4">
                    Taux de couverture:{" "}
                    <span className="font-medium">{zone.coverageRate}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Créé le {formatDate(zone.createdAt)}
                  </div>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>

      {/* Pagination */}
      {filteredZones.length > 0 && (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex justify-between sm:hidden">
            <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Précédent
            </button>
            <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Suivant
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Affichage de <span className="font-medium">1</span> à{" "}
                <span className="font-medium">{filteredZones.length}</span> sur{" "}
                <span className="font-medium">{zones.length}</span> résultats
              </p>
            </div>
            <div>
              <nav
                className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                aria-label="Pagination"
              >
                <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  <span className="sr-only">Précédent</span>
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <button
                  aria-current="page"
                  className="z-10 bg-green-50 border-green-500 text-green-600 relative inline-flex items-center px-4 py-2 border text-sm font-medium"
                >
                  1
                </button>
                <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  <span className="sr-only">Suivant</span>
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ZoneList;
