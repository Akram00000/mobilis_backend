import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  MapPinIcon,
  UserIcon,
  ClockIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon,
  PencilIcon,
  TrashIcon,
  PlayIcon,
  ArrowRightIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/24/outline";

const RouteDetail = ({ route, loading }) => {
  const [activeTab, setActiveTab] = useState("details");
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-t-4 border-gray-200 rounded-full loader border-t-green-600 animate-spin"></div>
      </div>
    );
  }

  if (!route) {
    return (
      <div className="p-4 m-4 text-gray-700 bg-gray-100 rounded-md">
        <p>Aucune information disponible.</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <ClockIcon className="mr-1 h-3 w-3" />
            En attente
          </span>
        );
      case "in_progress":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <PlayIcon className="mr-1 h-3 w-3" />
            En cours
          </span>
        );
      case "completed":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircleIcon className="mr-1 h-3 w-3" />
            Terminé
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircleIcon className="mr-1 h-3 w-3" />
            Annulé
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <EllipsisHorizontalIcon className="mr-1 h-3 w-3" />
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            {route.name}
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            {formatDate(route.date)}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          {getStatusBadge(route.status)}
        </div>
      </div>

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
              activeTab === "salesPoints"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setActiveTab("salesPoints")}
          >
            Points de Vente ({route.salesPoints?.length || 0})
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
        </nav>
      </div>

      <div className="px-4 py-5 sm:p-6">
        {activeTab === "details" && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <TruckIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Nom de l'itinéraire
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{route.name}</dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <ClockIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Heure de départ
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {route.startTime || "N/A"}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <UserIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Commercial
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {route.assignedTo ? (
                      <Link
                        to={`/cvi/${route.assignedTo.id}`}
                        className="text-green-600 hover:text-green-900"
                      >
                        {route.assignedTo.name}
                      </Link>
                    ) : (
                      "Non assigné"
                    )}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <MapPinIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Points de vente
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {route.salesPoints?.length || 0}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <ArrowRightIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Distance
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {route.distance ? `${route.distance} km` : "N/A"}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">
                    Description
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {route.description || "Aucune description disponible."}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="text-base font-medium text-gray-700 mb-3">
                  Résumé
                </h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <div className="text-sm font-medium text-gray-500">
                      Points de vente
                    </div>
                    <div className="mt-1 text-2xl font-semibold text-gray-900">
                      {route.salesPoints?.length || 0}
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <div className="text-sm font-medium text-gray-500">
                      Progression
                    </div>
                    <div className="mt-1 flex items-center">
                      <div className="w-full bg-gray-200 rounded h-2 mr-2">
                        <div
                          className={`h-2 rounded ${
                            route.status === "completed"
                              ? "bg-green-500"
                              : route.status === "in_progress"
                              ? "bg-blue-500"
                              : route.status === "cancelled"
                              ? "bg-red-500"
                              : "bg-yellow-500"
                          }`}
                          style={{ width: `${route.progress || 0}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-700">
                        {route.progress || 0}%
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <div className="text-sm font-medium text-gray-500">
                      Distance
                    </div>
                    <div className="mt-1 text-xl font-semibold text-gray-900">
                      {route.distance ? `${route.distance} km` : "N/A"}
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <div className="text-sm font-medium text-gray-500">
                      Temps estimé
                    </div>
                    <div className="mt-1 text-xl font-semibold text-gray-900">
                      {route.estimatedTime || "N/A"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                <h4 className="text-base font-medium text-gray-700 mb-3">
                  Statut
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Créé le</span>
                    <span className="text-sm text-gray-900">
                      {formatDate(route.createdAt)}
                    </span>
                  </div>
                  {route.startedAt && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Commencé le</span>
                      <span className="text-sm text-gray-900">
                        {formatDate(route.startedAt)}
                      </span>
                    </div>
                  )}
                  {route.completedAt && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Terminé le</span>
                      <span className="text-sm text-gray-900">
                        {formatDate(route.completedAt)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Statut actuel</span>
                    <span>{getStatusBadge(route.status)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "salesPoints" && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Points de Vente
            </h4>

            {route.salesPoints && route.salesPoints.length > 0 ? (
              <div className="space-y-4">
                {route.salesPoints.map((salesPoint, index) => (
                  <div
                    key={salesPoint.id}
                    className="border rounded-lg p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center">
                      <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center bg-green-100 rounded-full">
                        <span className="text-green-800 font-medium">
                          {index + 1}
                        </span>
                      </div>
                      <div className="ml-4">
                        <h5 className="text-sm font-medium text-gray-900">
                          {salesPoint.name}
                        </h5>
                        <p className="text-sm text-gray-500">
                          {salesPoint.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      {salesPoint.visited && (
                        <span className="inline-flex items-center mr-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircleIcon className="mr-1 h-3 w-3" />
                          Visité
                        </span>
                      )}
                      <Link
                        to={`/sales-points/${salesPoint.id}`}
                        className="ml-2 text-sm font-medium text-green-600 hover:text-green-500"
                      >
                        Détails
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center bg-gray-50 py-8 rounded-lg">
                <MapPinIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  Aucun point de vente
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Cet itinéraire ne contient aucun point de vente.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "map" && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Carte de l'itinéraire
            </h4>
            <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPinIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-1 text-sm text-gray-500">
                  Carte de l'itinéraire
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-3 bg-gray-50 text-right sm:px-6 flex justify-between">
        <button
          type="button"
          className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          <TrashIcon className="-ml-0.5 mr-2 h-4 w-4" />
          Supprimer
        </button>
        <div className="space-x-3">
          {route.status === "pending" && (
            <button
              type="button"
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <PlayIcon className="-ml-0.5 mr-2 h-4 w-4" />
              Démarrer
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate(`/routes/${route.id}/edit`)}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <PencilIcon className="-ml-0.5 mr-2 h-4 w-4" />
            Modifier
          </button>
        </div>
      </div>
    </div>
  );
};

export default RouteDetail;