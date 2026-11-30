import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  MapPinIcon,
  UsersIcon,
  BuildingStorefrontIcon,
  CalendarIcon,
  ClockIcon,
  PencilIcon,
  TrashIcon,
  AdjustmentsHorizontalIcon,
  ChartBarIcon,
  ListBulletIcon,
  GlobeEuropeAfricaIcon,
} from "@heroicons/react/24/outline";
import {
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid";
import StatusBadge from "../common/StatusBadge";
import useApi from "../../hooks/useApi";

const ZoneDetail = ({ zone, loading, error }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { get, put, loading: apiLoading, error: apiError } = useApi();
  const [activeTab, setActiveTab] = useState("details");
  const [editMode, setEditMode] = useState(false);

  // Form state for edit mode
  const [formData, setFormData] = useState({
    name: "",
    status: "",
    notes: "",
  });

  useEffect(() => {
    if (zone) {
      setFormData({
        name: zone.name,
        status: zone.status,
        notes: zone.notes || "",
      });
    }
  }, [zone]);

  const handleEditToggle = () => {
    setEditMode(!editMode);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // In a real app, you would update the zone via API
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // For demo purposes, we'll just toggle edit mode off
      setEditMode(false);
    } catch (err) {
      console.error("Error updating zone:", err);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  if (loading || !zone) {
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
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      {/* Header section with basic info and actions */}
      <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Détails de la Zone
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Informations et suivi de la zone commerciale
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <StatusBadge status={zone.status} size="md" />
          <button
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            onClick={handleEditToggle}
          >
            {editMode ? "Annuler" : "Modifier"}
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px">
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === "details"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setActiveTab("details")}
          >
            Détails
          </button>
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === "commercials"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setActiveTab("commercials")}
          >
            Commerciaux
          </button>
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === "map"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setActiveTab("map")}
          >
            Carte
          </button>
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === "history"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setActiveTab("history")}
          >
            Historique
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="px-4 py-5 sm:p-6">
        {/* Details Tab */}
        {activeTab === "details" && (
          <div>
            {editMode ? (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Nom de la Zone
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                        />
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Wilaya
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.wilaya}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Communes
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.communes.join(", ")}
                        </dd>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="status"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Statut
                        </label>
                        <select
                          id="status"
                          name="status"
                          value={formData.status}
                          onChange={handleInputChange}
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                          <option value="pending">En révision</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="notes"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Notes
                        </label>
                        <textarea
                          id="notes"
                          name="notes"
                          rows={4}
                          value={formData.notes}
                          onChange={handleInputChange}
                          className="mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                        />
                      </div>
                    </dl>
                  </div>

                  <div>
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Nombre de PDV
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.pdvCount}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Nombre de commerciaux
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.commercialCount}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Taille de la zone
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.areaSize}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Densité de PDV
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.pdvDensity === "high" ? "Forte" : 
                           zone.pdvDensity === "medium" ? "Moyenne" : "Faible"}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Taux de couverture
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.coverageRate}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Durée moyenne de visite
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.averageVisitDuration}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Créé le
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {formatDateTime(zone.createdAt)}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Créé par
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {zone.createdBy.name}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={handleEditToggle}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Enregistrer
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <MapPinIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Nom de la Zone
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.name}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <GlobeEuropeAfricaIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Wilaya
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.wilaya}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <ListBulletIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Communes
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.communes.join(", ")}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <BuildingStorefrontIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Nombre de PDV
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.pdvCount}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <UsersIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Nombre de commerciaux
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.commercialCount}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Taille de la zone
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.areaSize}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Densité de PDV
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.pdvDensity === "high" ? "Forte" : 
                         zone.pdvDensity === "medium" ? "Moyenne" : "Faible"}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Taux de couverture
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.coverageRate}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Durée moyenne de visite
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.averageVisitDuration}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <CalendarIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Créé le
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {formatDateTime(zone.createdAt)}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <UsersIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Créé par
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.createdBy.name}
                      </dd>
                    </div>

                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">
                        Notes
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {zone.notes}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Commercials Tab */}
        {activeTab === "commercials" && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Commerciaux Assignés
            </h4>

            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                      Nom
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Visites effectuées
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Taux de couverture
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Performance
                    </th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {zone.assignedCommercials.map((commercial) => (
                    <tr key={commercial.id}>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        {commercial.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {commercial.visitsCount}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        92%
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <div className="h-2 w-20 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-green-500" 
                              style={{ width: `${Math.min(100, commercial.visitsCount * 7)}%` }}
                            ></div>
                          </div>
                          <span className="ml-2 text-xs text-gray-500">
                            {Math.min(100, commercial.visitsCount * 7)}%
                          </span>
                        </div>
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <button className="text-green-600 hover:text-green-900">
                          Voir détails
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6">
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                Assigner un commercial
              </button>
            </div>
          </div>
        )}

        {/* Map Tab */}
        {activeTab === "map" && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Carte de la Zone
            </h4>
            <div className="h-96 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
              {/* In a real app, you would use a map component here */}
              <div className="text-center p-4">
                <MapPinIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <p className="text-gray-600">
                  Centre: {zone.mapData.center.lat}, {zone.mapData.center.lng}
                </p>
                <p className="text-gray-600 mt-2">
                  Limites: Nord {zone.mapData.bounds.north}, Sud {zone.mapData.bounds.south}, 
                  Est {zone.mapData.bounds.east}, Ouest {zone.mapData.bounds.west}
                </p>
                <p className="text-gray-600 mt-2">
                  {zone.pdvCount} PDV dans cette zone
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="text-sm font-medium text-gray-700">
                Statistiques de la zone
              </h5>
              <div className="mt-2 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="bg-white overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                        <BuildingStorefrontIcon className="h-6 w-6 text-white" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          PDV couverts
                        </dt>
                        <dd className="flex items-baseline">
                          <div className="text-2xl font-semibold text-gray-900">
                            {Math.round(zone.pdvCount * 0.92)}
                          </div>
                          <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                            <span>
                              {zone.coverageRate} de couverture
                            </span>
                          </div>
                        </dd>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                        <UsersIcon className="h-6 w-6 text-white" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Commerciaux
                        </dt>
                        <dd className="flex items-baseline">
                          <div className="text-2xl font-semibold text-gray-900">
                            {zone.commercialCount}
                          </div>
                          <div className="ml-2 flex items-baseline text-sm font-semibold text-blue-600">
                            <span>
                              {Math.round(zone.pdvCount / zone.commercialCount)} PDV/commercial
                            </span>
                          </div>
                        </dd>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-yellow-500 rounded-md p-3">
                        <ClockIcon className="h-6 w-6 text-white" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Temps moyen/visite
                        </dt>
                        <dd className="flex items-baseline">
                          <div className="text-2xl font-semibold text-gray-900">
                            {zone.averageVisitDuration}
                          </div>
                        </dd>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === "history" && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Historique des Activités
            </h4>

            <div className="flow-root">
              <ul className="-mb-8">
                {zone.history.map((item, itemIdx) => (
                  <li key={item.id}>
                    <div className="relative pb-8">
                      {itemIdx !== zone.history.length - 1 ? (
                        <span
                          className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                          aria-hidden="true"
                        />
                      ) : null}
                      <div className="relative flex space-x-3">
                        <div>
                          <span
                            className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                              item.action === "create"
                                ? "bg-green-100"
                                : item.action === "assign"
                                ? "bg-blue-100"
                                : item.action === "update"
                                ? "bg-yellow-100"
                                : "bg-gray-100"
                            }`}
                          >
                            {item.action === "create" && (
                              <PlusIcon
                                className="h-5 w-5 text-green-600"
                                aria-hidden="true"
                              />
                            )}
                            {item.action === "assign" && (
                              <UsersIcon
                                className="h-5 w-5 text-blue-600"
                                aria-hidden="true"
                              />
                            )}
                            {item.action === "update" && (
                              <PencilIcon
                                className="h-5 w-5 text-yellow-600"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                          <div>
                            <p className="text-sm text-gray-900">
                              {item.action === "create"
                                ? "Création de la zone"
                                : item.action === "assign"
                                ? "Affectation de commerciaux"
                                : item.action === "update"
                                ? "Mise à jour des informations"
                                : "Action"}{" "}
                              <span className="font-medium text-gray-900">
                                par {item.user}
                              </span>
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                              {item.notes}
                            </p>
                          </div>
                          <div className="text-right text-sm whitespace-nowrap text-gray-500">
                            {formatDateTime(item.date)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Footer Action Buttons */}
      <div className="px-4 py-3 bg-gray-50 text-right sm:px-6 flex justify-between">
        <button
          type="button"
          className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          <TrashIcon className="-ml-0.5 mr-2 h-4 w-4" />
          Supprimer
        </button>
        <div className="space-x-3">
          <button
            type="button"
            onClick={() => navigate(`/zones/${id}/optimize`)}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <AdjustmentsHorizontalIcon className="-ml-0.5 mr-2 h-4 w-4" />
            Optimiser la zone
          </button>
          <button
            type="button"
            onClick={() => navigate(`/zones/${id}/stats`)}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <ChartBarIcon className="-ml-0.5 mr-2 h-4 w-4" />
            Voir statistiques
          </button>
        </div>
      </div>
    </div>
  );
};

export default ZoneDetail;