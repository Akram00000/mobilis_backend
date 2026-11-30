import { useState } from "react";
import {
  MapPinIcon,
  UsersIcon,
  BuildingStorefrontIcon,
  ArrowPathIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const ZoneAssignment = ({ zone, onAssign, onUnassign }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCommercials, setSelectedCommercials] = useState([]);

  // Mock data - in a real app, this would come from props or API
  const availableCommercials = [
    {
      id: 1,
      name: "Karim Benzarti",
      currentZone: "Zone Oran Est",
      visitsCount: 14,
    },
    { id: 2, name: "Leila Bouaziz", currentZone: null, visitsCount: 8 },
    {
      id: 3,
      name: "Sofiane Feghouli",
      currentZone: "Zone Blida Sud",
      visitsCount: 22,
    },
    { id: 4, name: "Ahmed Boumlik", currentZone: null, visitsCount: 5 },
    {
      id: 5,
      name: "Yasmine Kadi",
      currentZone: "Zone Alger Centre",
      visitsCount: 18,
    },
  ];

  const handleAssign = (commercial) => {
    if (!selectedCommercials.some((c) => c.id === commercial.id)) {
      setSelectedCommercials([...selectedCommercials, commercial]);
    }
  };

  const handleUnassign = (commercialId) => {
    setSelectedCommercials(
      selectedCommercials.filter((c) => c.id !== commercialId)
    );
  };

  const handleSaveAssignments = () => {
    onAssign(selectedCommercials);
    setSelectedCommercials([]);
  };

  const filteredCommercials = availableCommercials.filter(
    (commercial) =>
      commercial.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedCommercials.some((c) => c.id === commercial.id)
  );

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900">
          Affectation des Commerciaux à la Zone: {zone.name}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Sélectionnez les commerciaux à affecter à cette zone
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Available Commercials */}
        <div>
          <div className="mb-4">
            <label
              htmlFor="search"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Rechercher des commerciaux
            </label>
            <div className="relative">
              <input
                type="text"
                id="search"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                placeholder="Nom du commercial..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                  >
                    Nom
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                  >
                    Zone actuelle
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                  >
                    Visites
                  </th>
                  <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                    <span className="sr-only">Affecter</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {filteredCommercials.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-4 text-center text-sm text-gray-500"
                    >
                      Aucun commercial trouvé
                    </td>
                  </tr>
                ) : (
                  filteredCommercials.map((commercial) => (
                    <tr key={commercial.id}>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        {commercial.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {commercial.currentZone || "Non affecté"}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {commercial.visitsCount}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <button
                          onClick={() => handleAssign(commercial)}
                          className="text-green-600 hover:text-green-900"
                        >
                          <PlusIcon className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Commercials */}
        <div>
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-1">
              Commerciaux sélectionnés ({selectedCommercials.length})
            </h4>
            <p className="text-xs text-gray-500">
              Ces commerciaux seront affectés à la zone lors de la sauvegarde
            </p>
          </div>

          {selectedCommercials.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
              <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                Aucun commercial sélectionné
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Sélectionnez des commerciaux dans la liste à gauche
              </p>
            </div>
          ) : (
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                    >
                      Nom
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Zone actuelle
                    </th>
                    <th
                      scope="col"
                      className="relative py-3.5 pl-3 pr-4 sm:pr-6"
                    >
                      <span className="sr-only">Retirer</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {selectedCommercials.map((commercial) => (
                    <tr key={commercial.id}>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        {commercial.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {commercial.currentZone || "Non affecté"}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <button
                          onClick={() => handleUnassign(commercial.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <XMarkIcon className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleSaveAssignments}
              disabled={selectedCommercials.length === 0}
              className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
                selectedCommercials.length === 0
                  ? "bg-gray-400"
                  : "bg-green-600 hover:bg-green-700"
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
            >
              Sauvegarder les affectations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZoneAssignment;
