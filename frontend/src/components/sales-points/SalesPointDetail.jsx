import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  BuildingOfficeIcon,
  UserIcon,
  IdentificationIcon,
  ClockIcon,
  PencilIcon,
  TrashIcon,
  ChartBarIcon,
  QrCodeIcon,
} from "@heroicons/react/24/outline"; // Added /24/
import { StarIcon } from "@heroicons/react/24/solid"; // Added /24/

const SalesPointDetail = ({ salesPoint, loading = false }) => {
  const [activeTab, setActiveTab] = useState("details");
  const [showQRCode, setShowQRCode] = useState(false);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-t-4 border-gray-200 rounded-full loader border-t-green-600 animate-spin"></div>
      </div>
    );
  }

  if (!salesPoint) {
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

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            {salesPoint.name}
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Point de vente #{salesPoint.id}
          </p>
        </div>
        <div className="flex space-x-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              salesPoint.status === "active"
                ? "bg-green-100 text-green-800"
                : salesPoint.status === "inactive"
                ? "bg-red-100 text-red-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {salesPoint.status === "active"
              ? "Actif"
              : salesPoint.status === "inactive"
              ? "Inactif"
              : "En cours"}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            Catégorie {salesPoint.category || "N/A"}
          </span>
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
              activeTab === "visits"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setActiveTab("visits")}
          >
            Visites
          </button>
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === "location"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setActiveTab("location")}
          >
            Localisation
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
                    <BuildingOfficeIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Nom du Point de Vente
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.name}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <MapPinIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Adresse
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.address}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <PhoneIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Téléphone
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.phone}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <EnvelopeIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Email
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.email || "N/A"}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <IdentificationIcon className="h-5 w-5 mr-1 text-gray-400" />
                    N° RC
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.registrationNumber || "N/A"}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <IdentificationIcon className="h-5 w-5 mr-1 text-gray-400" />
                    N° NIF
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.taxNumber || "N/A"}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <UserIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Gérant
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.manager || "N/A"}
                    {salesPoint.managerPhone && ` - ${salesPoint.managerPhone}`}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">Notes</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.notes || "Aucune note disponible."}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Wilaya</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.wilaya}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Commune</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.commune}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Zone</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.zone ? (
                      <Link
                        to={`/zones/${salesPoint.zone.id}`}
                        className="text-green-600 hover:text-green-900"
                      >
                        {salesPoint.zone.name}
                      </Link>
                    ) : (
                      "Non assigné"
                    )}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Type</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.type === "retail"
                      ? "Détaillant"
                      : salesPoint.type === "wholesale"
                      ? "Grossiste"
                      : salesPoint.type === "dealer"
                      ? "Revendeur"
                      : salesPoint.type || "N/A"}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Dernière visite
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {formatDate(salesPoint.lastVisit)}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Nombre de visites
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.totalVisits || 0}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Fréquence de visite
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {salesPoint.visitFrequency === "daily"
                      ? "Quotidienne"
                      : salesPoint.visitFrequency === "weekly"
                      ? "Hebdomadaire"
                      : salesPoint.visitFrequency === "monthly"
                      ? "Mensuelle"
                      : salesPoint.visitFrequency || "N/A"}
                  </dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Date de création
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {formatDate(salesPoint.createdAt)}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">
                    Évaluation
                  </dt>
                  <dd className="mt-1 flex">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <StarIcon
                        key={rating}
                        className={`h-5 w-5 flex-shrink-0 ${
                          rating <= (salesPoint.rating || 0)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="button"
                    onClick={() => setShowQRCode(!showQRCode)}
                    className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    <QrCodeIcon className="-ml-0.5 mr-2 h-4 w-4" />
                    {showQRCode ? "Masquer le QR Code" : "Afficher le QR Code"}
                  </button>

                  {showQRCode && (
                    <div className="mt-4 bg-white p-4 border rounded-lg flex flex-col items-center">
                      <div className="bg-gray-200 h-32 w-32 flex items-center justify-center">
                        <div className="text-center">
                          <QrCodeIcon className="h-20 w-20 text-gray-500 mx-auto" />
                          <span className="text-xs text-gray-500">
                            PDV-{salesPoint.id}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-gray-500">
                        Scanner ce code lors de votre visite
                      </p>
                    </div>
                  )}
                </div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === "visits" && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Historique des Visites
            </h4>

            {salesPoint.visits && salesPoint.visits.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Date
                      </th>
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
                        Durée
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Statut
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {salesPoint.visits.map((visit) => (
                      <tr key={visit.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(visit.date)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center text-white font-medium">
                              {visit.agent?.name?.charAt(0) || "U"}
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-medium text-gray-900">
                                {visit.agent?.name || "N/A"}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {visit.duration} min
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              visit.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : visit.status === "cancelled"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {visit.status === "completed"
                              ? "Terminée"
                              : visit.status === "cancelled"
                              ? "Annulée"
                              : visit.status === "pending"
                              ? "En attente"
                              : visit.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {visit.notes || "Aucune note"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center bg-gray-50 py-8 rounded-lg">
                <ClockIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  Aucune visite
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Aucune visite n'a été enregistrée pour ce point de vente.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "location" && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Localisation
            </h4>

            <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <div className="text-center">
                <MapPinIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-1 text-sm text-gray-500">
                  Coordonnées: {salesPoint.latitude}, {salesPoint.longitude}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border rounded-lg p-4">
                <h5 className="text-sm font-medium text-gray-700 mb-2">
                  Adresse complète
                </h5>
                <p className="text-sm text-gray-500">{salesPoint.address}</p>
                <p className="text-sm text-gray-500">
                  {salesPoint.commune}, {salesPoint.wilaya}
                </p>
              </div>

              <div className="border rounded-lg p-4">
                <h5 className="text-sm font-medium text-gray-700 mb-2">
                  Zone commerciale
                </h5>
                {salesPoint.zone ? (
                  <div>
                    <p className="text-sm text-gray-900">
                      {salesPoint.zone.name}
                    </p>
                    <Link
                      to={`/zones/${salesPoint.zone.id}`}
                      className="mt-2 inline-flex items-center text-sm font-medium text-green-600 hover:text-green-500"
                    >
                      Voir la zone
                      <svg
                        className="ml-1 h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">
                    Non assigné à une zone
                  </p>
                )}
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
          <Link
            to="#"
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <ChartBarIcon className="-ml-0.5 mr-2 h-4 w-4" />
            Rapports
          </Link>
          <Link
            to={`/sales-points/${salesPoint.id}/edit`}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <PencilIcon className="-ml-0.5 mr-2 h-4 w-4" />
            Modifier
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SalesPointDetail;
