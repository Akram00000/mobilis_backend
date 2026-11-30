import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  UserIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  IdentificationIcon,
  BuildingOfficeIcon,
  CalendarIcon,
  ClockIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import {
  CheckCircleIcon,         
  XCircleIcon,
} from "@heroicons/react/24/solid";
import StatusBadge from "../common/StatusBadge";
import useApi from "../../hooks/useApi";

const ProspectionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { get, put, loading, error } = useApi();
  const [prospection, setProspection] = useState(null);
  const [activeTab, setActiveTab] = useState("details");
  const [editMode, setEditMode] = useState(false);

  // Form state for edit mode
  const [formData, setFormData] = useState({
    status: "",
    notes: "",
    followUpDate: "",
  });

  useEffect(() => {
    const fetchProspectionData = async () => {
      try {
        // In a real app, uncomment this to use the API
        // const response = await get(`/prospection/${id}`);
        // setProspection(response);

        // Mock data for demonstration
        await new Promise((resolve) => setTimeout(resolve, 800));

        const mockProspection = {
          id: parseInt(id),
          name: "Nouveau PDV Bab Ezzouar",
          address: "15 Rue des Trois Frères Bouadou, Bab Ezzouar, Alger",
          phone: "0555123456",
          email: "contact@pdv-babezzouar.dz",
          location: {
            latitude: 36.7222,
            longitude: 3.1816,
          },
          status: "pending",
          type: "retail",
          registrationNumber: "RC-16854-B-21",
          taxNumber: "NIF-19854621",
          createdAt: "2025-02-15T14:30:00",
          createdBy: {
            id: 1,
            name: "Ahmed Boumlik",
          },
          contactPerson: "Mohamed Belhadj",
          contactPosition: "Gérant",
          potentialValue: 4,
          wilaya: "Alger",
          commune: "Bab Ezzouar",
          notes:
            "PDV avec potentiel élevé, bonne localisation à proximité du centre commercial. Le gérant est très intéressé par nos produits et services.",
          visitsCount: 2,
          lastVisit: "2025-03-10T09:15:00",
          followUpDate: "2025-03-25",
          history: [
            {
              id: 1,
              date: "2025-02-15T14:30:00",
              user: "Ahmed Boumlik",
              action: "create",
              notes: "Création du prospect suite à la visite initiale.",
            },
            {
              id: 2,
              date: "2025-03-01T10:45:00",
              user: "Ahmed Boumlik",
              action: "visit",
              notes:
                "Première visite de suivi. Présentation détaillée des produits, intérêt marqué.",
            },
            {
              id: 3,
              date: "2025-03-10T09:15:00",
              user: "Karim Benzarti",
              action: "visit",
              notes:
                "Deuxième visite. Discussion des conditions commerciales et du processus d'intégration.",
            },
          ],
        };

        setProspection(mockProspection);

        // Initialize form data for edit mode
        setFormData({
          status: mockProspection.status,
          notes: mockProspection.notes,
          followUpDate: mockProspection.followUpDate,
        });
      } catch (err) {
        console.error("Error fetching prospection data:", err);
      }
    };

    fetchProspectionData();
  }, [id, get]);

  const handleEditToggle = () => {
    setEditMode(!editMode);
    if (!editMode) {
      // Reset form data when entering edit mode
      setFormData({
        status: prospection.status,
        notes: prospection.notes,
        followUpDate: prospection.followUpDate,
      });
    }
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
      // In a real app, uncomment this to use the API
      // await put(`/prospection/${id}`, formData);

      // For demonstration, simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Update local state
      setProspection({
        ...prospection,
        status: formData.status,
        notes: formData.notes,
        followUpDate: formData.followUpDate,
        history: [
          {
            id: prospection.history.length + 1,
            date: new Date().toISOString(),
            user: "Current User",
            action: "update",
            notes: "Mise à jour des informations du prospect.",
          },
          ...prospection.history,
        ],
      });

      // Exit edit mode
      setEditMode(false);
    } catch (err) {
      console.error("Error updating prospection:", err);
    }
  };

  if (loading || !prospection) {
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

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      {/* Header section with basic info and actions */}
      <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Détails du Prospect
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Informations et suivi du point de vente prospection
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <StatusBadge status={prospection.status} size="md" />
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
              activeTab === "history"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setActiveTab("history")}
          >
            Historique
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
                        <dt className="text-sm font-medium text-gray-500">
                          Nom du Point de Vente
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.name}
                        </dd>
                      </div>

                      <div className="sm:col-span-2">
                        <dt className="text-sm font-medium text-gray-500">
                          Adresse
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.address}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Téléphone
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.phone}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Email
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.email}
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
                          <option value="pending">En attente</option>
                          <option value="qualified">Qualifié</option>
                          <option value="negotiation">Négociation</option>
                          <option value="won">Gagné</option>
                          <option value="lost">Perdu</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="followUpDate"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Date de suivi
                        </label>
                        <input
                          type="date"
                          id="followUpDate"
                          name="followUpDate"
                          value={formData.followUpDate}
                          onChange={handleInputChange}
                          className="mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                        />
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
                      <div className="sm:col-span-2">
                        <dt className="text-sm font-medium text-gray-500">
                          Contact
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.contactPerson}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Poste
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.contactPosition}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Valeur Potentielle
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {Array(5)
                            .fill(0)
                            .map((_, index) => (
                              <span
                                key={index}
                                className={`${
                                  index < prospection.potentialValue
                                    ? "text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              >
                                ★
                              </span>
                            ))}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Visites
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.visitsCount}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          Dernière Visite
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {formatDate(prospection.lastVisit)}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          N° RC
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.registrationNumber}
                        </dd>
                      </div>

                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">
                          N° NIF
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {prospection.taxNumber}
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
                        <BuildingOfficeIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Nom du Point de Vente
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.name}
                      </dd>
                    </div>

                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <MapPinIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Adresse
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.address}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <PhoneIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Téléphone
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.phone}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <EnvelopeIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Email
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.email}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <IdentificationIcon className="h-5 w-5 mr-1 text-gray-400" />
                        N° RC
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.registrationNumber}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <IdentificationIcon className="h-5 w-5 mr-1 text-gray-400" />
                        N° NIF
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.taxNumber}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <CalendarIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Créé le
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {formatDateTime(prospection.createdAt)}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <UserIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Créé par
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.createdBy.name}
                      </dd>
                    </div>

                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">
                        Notes
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.notes}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <UserIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Contact
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.contactPerson}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Poste
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.contactPosition}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Wilaya
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.wilaya}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Commune
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.commune}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Type
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.type === "retail"
                          ? "Détaillant"
                          : prospection.type === "wholesale"
                          ? "Grossiste"
                          : prospection.type === "dealer"
                          ? "Revendeur"
                          : prospection.type}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Valeur Potentielle
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {Array(5)
                          .fill(0)
                          .map((_, index) => (
                            <span
                              key={index}
                              className={`${
                                index < prospection.potentialValue
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            >
                              ★
                            </span>
                          ))}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Status
                      </dt>
                      <dd className="mt-1 text-sm">
                        <StatusBadge status={prospection.status} />
                      </dd>
                    </div>

                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <CalendarIcon className="h-5 w-5 mr-1 text-gray-400" />
                        Date de Suivi
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {formatDate(prospection.followUpDate)}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Nombre de Visites
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {prospection.visitsCount}
                      </dd>
                    </div>

                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">
                        Dernière Visite
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {formatDate(prospection.lastVisit)}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}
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
                {prospection.history.map((item, itemIdx) => (
                  <li key={item.id}>
                    <div className="relative pb-8">
                      {itemIdx !== prospection.history.length - 1 ? (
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
                                : item.action === "visit"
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
                            {item.action === "visit" && (
                              <MapPinIcon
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
                                ? "Création du prospect"
                                : item.action === "visit"
                                ? "Visite effectuée"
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

        {/* Location Tab */}
        {activeTab === "location" && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Localisation
            </h4>
            <div className="h-96 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
              {/* In a real app, you would use a map component here */}
              <div className="text-center p-4">
                <MapPinIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <p className="text-gray-600">
                  Coordonnées GPS: {prospection.location.latitude},{" "}
                  {prospection.location.longitude}
                </p>
                <p className="text-gray-600 mt-2">{prospection.address}</p>
                <p className="text-gray-600">
                  {prospection.commune}, {prospection.wilaya}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-between">
              <div>
                <h5 className="text-sm font-medium text-gray-700">
                  Points de vente à proximité
                </h5>
                <p className="text-sm text-gray-500 mt-1">
                  Aucun point de vente trouvé dans un rayon de 1km
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                Voir sur la carte
              </button>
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
            onClick={() => navigate(`/prospection/${id}/convert`)}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <CheckCircleIcon className="-ml-0.5 mr-2 h-4 w-4" />
            Convertir en PDV
          </button>
          <button
            type="button"
            onClick={() => navigate(`/prospection/${id}/visit`)}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <MapPinIcon className="-ml-0.5 mr-2 h-4 w-4" />
            Planifier Visite
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProspectionDetail;
