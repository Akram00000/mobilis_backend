import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  PlusIcon,
  FunnelIcon, // Replaces FilterIcon
  ArrowPathIcon, // Replaces RefreshIcon
  ArrowDownTrayIcon, // Replaces DownloadIcon
  MagnifyingGlassIcon, // Replaces SearchIcon
  BarsArrowUpIcon, // Replaces SortAscendingIcon
  EllipsisVerticalIcon, // Replaces DotsVerticalIcon
  MapPinIcon, // Replaces LocationMarkerIcon
  UserIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";
import StatusBadge from "../common/StatusBadge";
import useApi from "../../hooks/useApi";

const ProspectionList = () => {
  const navigate = useNavigate();
  const { get, loading, error } = useApi();
  const [prospects, setProspects] = useState([]);
  const [filteredProspects, setFilteredProspects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterWilaya, setFilterWilaya] = useState("all");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "desc",
  });

  // Mock data for demonstration
  useEffect(() => {
    const fetchProspects = async () => {
      try {
        // In a real app, uncomment this to use the API
        // const response = await get('/prospection');
        // setProspects(response);

        // Mock data for demonstration
        await new Promise((resolve) => setTimeout(resolve, 800));

        const mockProspects = [
          {
            id: 1,
            name: "Nouveau PDV Bab Ezzouar",
            address: "15 Rue des Trois Frères Bouadou, Bab Ezzouar, Alger",
            phone: "0555123456",
            contactPerson: "Mohamed Belhadj",
            status: "pending",
            createdAt: "2025-02-15T14:30:00",
            createdBy: {
              id: 1,
              name: "Ahmed Boumlik",
            },
            wilaya: "Alger",
            commune: "Bab Ezzouar",
            potentialValue: 4,
            followUpDate: "2025-03-25",
            visitsCount: 2,
            lastVisit: "2025-03-10T09:15:00",
          },
          {
            id: 2,
            name: "Librairie El Fadjer",
            address: "3 Rue Ali Boumendjel, Centre Ville, Oran",
            phone: "0555987654",
            contactPerson: "Karim Hadj",
            status: "qualified",
            createdAt: "2025-02-10T09:15:00",
            createdBy: {
              id: 2,
              name: "Karim Benzarti",
            },
            wilaya: "Oran",
            commune: "Centre Ville",
            potentialValue: 3,
            followUpDate: "2025-03-15",
            visitsCount: 3,
            lastVisit: "2025-03-05T14:20:00",
          },
          {
            id: 3,
            name: "Électronique Moderne",
            address: "45 Avenue Hassiba Ben Bouali, Sidi M'Hamed, Alger",
            phone: "0555456789",
            contactPerson: "Amina Kadi",
            status: "negotiation",
            createdAt: "2025-01-25T11:00:00",
            createdBy: {
              id: 3,
              name: "Leila Bouaziz",
            },
            wilaya: "Alger",
            commune: "Sidi M'Hamed",
            potentialValue: 5,
            followUpDate: "2025-03-18",
            visitsCount: 4,
            lastVisit: "2025-03-12T10:30:00",
          },
          {
            id: 4,
            name: "Épicerie El Amel",
            address: "12 Rue Larbi Ben M'Hidi, Constantine",
            phone: "0555234567",
            contactPerson: "Youcef Belmadi",
            status: "won",
            createdAt: "2025-01-15T16:45:00",
            createdBy: {
              id: 4,
              name: "Sofiane Feghouli",
            },
            wilaya: "Constantine",
            commune: "Centre Ville",
            potentialValue: 2,
            followUpDate: null,
            visitsCount: 2,
            lastVisit: "2025-02-20T15:45:00",
          },
          {
            id: 5,
            name: "Café Télécom",
            address: "8 Boulevard Mohamed Khemisti, Hydra, Alger",
            phone: "0555345678",
            contactPerson: "Sara Saïd",
            status: "lost",
            createdAt: "2025-01-10T13:30:00",
            createdBy: {
              id: 1,
              name: "Ahmed Boumlik",
            },
            wilaya: "Alger",
            commune: "Hydra",
            potentialValue: 3,
            followUpDate: null,
            visitsCount: 1,
            lastVisit: "2025-01-15T09:00:00",
          },
        ];

        setProspects(mockProspects);
      } catch (err) {
        console.error("Error fetching prospects:", err);
      }
    };

    fetchProspects();
  }, [get]);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...prospects];

    // Apply status filter
    if (filterStatus !== "all") {
      result = result.filter((prospect) => prospect.status === filterStatus);
    }

    // Apply wilaya filter
    if (filterWilaya !== "all") {
      result = result.filter((prospect) => prospect.wilaya === filterWilaya);
    }

    // Apply search term
    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      result = result.filter(
        (prospect) =>
          prospect.name.toLowerCase().includes(lowerCaseSearchTerm) ||
          prospect.address.toLowerCase().includes(lowerCaseSearchTerm) ||
          prospect.contactPerson.toLowerCase().includes(lowerCaseSearchTerm) ||
          prospect.phone.includes(searchTerm)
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

    setFilteredProspects(result);
  }, [prospects, searchTerm, filterStatus, filterWilaya, sortConfig]);

  // Get list of unique wilayas for filter
  const wilayas = [
    "all",
    ...new Set(prospects.map((prospect) => prospect.wilaya)),
  ];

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

  if (loading && prospects.length === 0) {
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
            Liste des Prospects
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Gestion des points de vente en prospection
          </p>
        </div>
        <Link
          to="/prospection/new"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Ajouter Prospect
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
                <option value="pending">En attente</option>
                <option value="qualified">Qualifié</option>
                <option value="negotiation">Négociation</option>
                <option value="won">Gagné</option>
                <option value="lost">Perdu</option>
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

      {/* Prospects list */}
      <ul className="divide-y divide-gray-200">
        {filteredProspects.length === 0 ? (
          <li className="px-4 py-5 sm:px-6 text-center text-gray-500">
            Aucun prospect trouvé.
          </li>
        ) : (
          filteredProspects.map((prospect) => (
            <li
              key={prospect.id}
              className="px-4 py-4 sm:px-6 hover:bg-gray-50 cursor-pointer"
              onClick={() => navigate(`/prospection/${prospect.id}`)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-md bg-green-100 flex items-center justify-center text-green-700 font-medium">
                      {prospect.name.substring(0, 2).toUpperCase()}
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                      {prospect.name}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPinIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                      {prospect.address}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <StatusBadge status={prospect.status} />
                  <button className="ml-2 text-gray-400 hover:text-gray-500">
                    <EllipsisVerticalIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="mt-2 sm:flex sm:justify-between">
                <div className="sm:flex">
                  <div className="flex items-center text-sm text-gray-500">
                    <UserIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                    {prospect.contactPerson}
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                    <CalendarIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                    Créé le {formatDate(prospect.createdAt)}
                  </div>
                </div>
                <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                  <div className="flex mr-4">
                    {Array(5)
                      .fill(0)
                      .map((_, index) => (
                        <StarIcon
                          key={index}
                          className={`h-4 w-4 ${
                            index < prospect.potentialValue
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                  </div>
                  <div className="text-sm text-gray-500">
                    {prospect.visitsCount} visite
                    {prospect.visitsCount !== 1 && "s"}
                  </div>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>

      {/* Pagination */}
      {filteredProspects.length > 0 && (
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
                <span className="font-medium">{filteredProspects.length}</span>{" "}
                sur <span className="font-medium">{prospects.length}</span>{" "}
                résultats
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

export default ProspectionList;
