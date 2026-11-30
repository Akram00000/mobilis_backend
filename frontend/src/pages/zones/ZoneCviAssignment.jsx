import { useState, useEffect } from "react";
import {
  MapPinIcon,
  UsersIcon,
  BuildingStorefrontIcon,
  ArrowPathIcon,
  PlusIcon,
  XMarkIcon,
  CalendarIcon,
  ClockIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import useApi from "../../hooks/useApi";

const ZoneCviAssignment = ({ wilaya, onAssignmentComplete }) => {
  const [loading, setLoading] = useState(true);
  const [zones, setZones] = useState([]);
  const [availableCvis, setAvailableCvis] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);
  const [zoneAssignments, setZoneAssignments] = useState({});
  const [deadlineDate, setDeadlineDate] = useState("");
  const [error, setError] = useState(null);
  const { get, post, loading: apiLoading } = useApi();

  // Load zones and CVIs data for the wilaya
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // In a real app, fetch from API
        // const zonesResponse = await get(`/wilayas/${wilaya.id}/zones`);
        // const cvisResponse = await get(`/wilayas/${wilaya.id}/cvis`);
        
        // Mock data
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const mockZones = [
          {
            id: 1,
            name: "Zone Alger Centre",
            pdvCount: 42,
            currentCvis: [],
            color: "#34D399" // green-400
          },
          {
            id: 2,
            name: "Zone Alger Est",
            pdvCount: 28,
            currentCvis: [],
            color: "#60A5FA" // blue-400
          },
          {
            id: 3,
            name: "Zone Alger Ouest",
            pdvCount: 35,
            currentCvis: [],
            color: "#F87171" // red-400
          },
          {
            id: 4,
            name: "Zone Bab Ezzouar",
            pdvCount: 22,
            currentCvis: [],
            color: "#FBBF24" // yellow-400
          },
          {
            id: 5,
            name: "Zone Dar El Beida",
            pdvCount: 19,
            currentCvis: [],
            color: "#A78BFA" // purple-400
          }
        ];
        
        const mockCvis = [
          { id: 1, name: "Ahmed Boumlik", visitsCount: 256, performance: 92, capacity: 50 },
          { id: 2, name: "Karim Benzarti", visitsCount: 198, performance: 85, capacity: 45 },
          { id: 3, name: "Leila Bouaziz", visitsCount: 210, performance: 88, capacity: 45 },
          { id: 4, name: "Sofiane Feghouli", visitsCount: 178, performance: 79, capacity: 40 },
          { id: 5, name: "Selma Rahmi", visitsCount: 223, performance: 90, capacity: 45 },
          { id: 6, name: "Hamid Ziani", visitsCount: 187, performance: 82, capacity: 40 },
          { id: 7, name: "Amina Khelif", visitsCount: 201, performance: 87, capacity: 45 }
        ];
        
        setZones(mockZones);
        setAvailableCvis(mockCvis);
        
        // Initialize zone assignments
        const initialAssignments = {};
        mockZones.forEach(zone => {
          initialAssignments[zone.id] = [];
        });
        setZoneAssignments(initialAssignments);
        
        // Set default deadline to 2 weeks from now
        const twoWeeksFromNow = new Date();
        twoWeeksFromNow.setDate(twoWeeksFromNow.getDate() + 14);
        setDeadlineDate(twoWeeksFromNow.toISOString().split('T')[0]);
        
      } catch (err) {
        setError("Erreur lors du chargement des données");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [wilaya.id, get]);
  
  // Select a zone to work with
  const handleZoneSelect = (zone) => {
    setSelectedZone(zone);
  };
  
  // Assign CVI to selected zone
  const handleAssignCvi = (cviId) => {
    if (!selectedZone) return;
    
    // Update assignments
    setZoneAssignments(prev => {
      const updatedAssignments = { ...prev };
      
      // First remove CVI from any zone it might be in
      Object.keys(updatedAssignments).forEach(zoneId => {
        updatedAssignments[zoneId] = updatedAssignments[zoneId].filter(id => id !== cviId);
      });
      
      // Then add it to the selected zone
      updatedAssignments[selectedZone.id] = [...updatedAssignments[selectedZone.id], cviId];
      
      return updatedAssignments;
    });
  };
  
  // Remove CVI from selected zone
  const handleRemoveCvi = (cviId) => {
    if (!selectedZone) return;
    
    setZoneAssignments(prev => {
      const updatedAssignments = { ...prev };
      updatedAssignments[selectedZone.id] = updatedAssignments[selectedZone.id].filter(id => id !== cviId);
      return updatedAssignments;
    });
  };
  
  // Check if a CVI is assigned to any zone
  const isCviAssigned = (cviId) => {
    return Object.values(zoneAssignments).some(assignments => assignments.includes(cviId));
  };
  
  // Get zones a CVI is assigned to
  const getAssignedZone = (cviId) => {
    for (const [zoneId, assignments] of Object.entries(zoneAssignments)) {
      if (assignments.includes(cviId)) {
        return zones.find(z => z.id.toString() === zoneId.toString());
      }
    }
    return null;
  };
  
  // Get CVIs assigned to a specific zone
  const getCvisForZone = (zoneId) => {
    const assignedCviIds = zoneAssignments[zoneId] || [];
    return availableCvis.filter(cvi => assignedCviIds.includes(cvi.id));
  };
  
  // Check if all zones have at least one CVI assigned
  const allZonesHaveCvis = () => {
    return zones.every(zone => (zoneAssignments[zone.id] || []).length > 0);
  };
  
  // Handle submission of assignments
  const handleSubmit = async () => {
    if (!allZonesHaveCvis()) {
      setError("Chaque zone doit avoir au moins un commercial assigné");
      return;
    }
    
    if (!deadlineDate) {
      setError("Veuillez définir une date d'échéance pour la planification");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // In a real app, send to API
      // await post('/wilayas/${wilaya.id}/assignments', {
      //   assignments: zoneAssignments,
      //   deadline: deadlineDate
      // });
      
      // Mock successful API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Notify parent component
      if (onAssignmentComplete) {
        onAssignmentComplete({
          wilayaId: wilaya.id,
          assignments: zoneAssignments,
          deadline: deadlineDate
        });
      }
      
      // Success message
      alert("Assignations enregistrées avec succès. La planification sera générée automatiquement.");
      
    } catch (err) {
      setError("Erreur lors de l'enregistrement des assignations");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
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
  
  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
        <h3 className="text-lg font-medium leading-6 text-gray-900">
          Assignation des Commerciaux aux Zones - {wilaya.name}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Assignez les commerciaux aux zones pour la planification automatique des visites
        </p>
      </div>
      
      <div className="p-6">
        {/* Deadline setting */}
        <div className="mb-6 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <h4 className="text-sm font-medium text-yellow-800 flex items-center">
            <CalendarIcon className="h-5 w-5 mr-2 text-yellow-600" />
            Date d'échéance pour la planification
          </h4>
          <div className="mt-2 flex items-center">
            <input
              type="date"
              value={deadlineDate}
              onChange={(e) => setDeadlineDate(e.target.value)}
              className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-48 sm:text-sm border-gray-300 rounded-md"
            />
            <span className="ml-3 text-sm text-gray-500">
              La planification sera générée jusqu'à cette date
            </span>
          </div>
        </div>
        
        {/* Main grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Zones list */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Zones disponibles</h4>
            <div className="space-y-2">
              {zones.map(zone => (
                <button
                  key={zone.id}
                  onClick={() => handleZoneSelect(zone)}
                  className={`w-full px-4 py-3 rounded-lg flex items-center justify-between ${
                    selectedZone?.id === zone.id 
                      ? 'bg-green-50 border-2 border-green-500'
                      : 'border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <div 
                      className="h-4 w-4 rounded-full mr-3" 
                      style={{ backgroundColor: zone.color }}
                    ></div>
                    <div className="text-left">
                      <div className="font-medium">{zone.name}</div>
                      <div className="text-xs text-gray-500">{zone.pdvCount} points de vente</div>
                    </div>
                  </div>
                  <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {getCvisForZone(zone.id).length} CVIs
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Zone details and assignments */}
          <div className="lg:col-span-2">
            {selectedZone ? (
              <div>
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-medium text-gray-900 flex items-center">
                      <div 
                        className="h-4 w-4 rounded-full mr-3" 
                        style={{ backgroundColor: selectedZone.color }}
                      ></div>
                      {selectedZone.name}
                    </h4>
                    <div className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {selectedZone.pdvCount} PDVs
                    </div>
                  </div>
                  
                  {/* Assigned CVIs */}
                  <div className="mt-4">
                    <h5 className="text-sm font-medium text-gray-700 mb-2">Commerciaux assignés</h5>
                    <div className="space-y-2">
                      {getCvisForZone(selectedZone.id).length === 0 ? (
                        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                          <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
                          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun commercial assigné</h3>
                          <p className="mt-1 text-sm text-gray-500">
                            Assignez des commerciaux à cette zone en les sélectionnant dans la liste ci-dessous
                          </p>
                        </div>
                      ) : (
                        getCvisForZone(selectedZone.id).map(cvi => (
                          <div 
                            key={cvi.id} 
                            className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                          >
                            <div className="flex items-center">
                              <UserCircleIcon className="h-8 w-8 text-gray-400 mr-3" />
                              <div>
                                <div className="font-medium">{cvi.name}</div>
                                <div className="text-xs text-gray-500">
                                  {cvi.visitsCount} visites • Performance: {cvi.performance}%
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => handleRemoveCvi(cvi.id)}
                              className="p-1 text-red-600 hover:text-red-900"
                            >
                              <XMarkIcon className="h-5 w-5" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Available CVIs to assign */}
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Commerciaux disponibles</h5>
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg mb-4">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                            Commercial
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            Capacité
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            Performance
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            Assigné à
                          </th>
                          <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                            <span className="sr-only">Actions</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {availableCvis.map(cvi => {
                          const assignedZone = getAssignedZone(cvi.id);
                          const isAssigned = !!assignedZone;
                          const isAssignedToCurrentZone = assignedZone?.id === selectedZone.id;
                          
                          return (
                            <tr key={cvi.id}>
                              <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                {cvi.name}
                              </td>
                              <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                {cvi.capacity} PDVs
                              </td>
                              <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                <div className="flex items-center">
                                  <div className="w-16 bg-gray-200 rounded h-2 mr-2">
                                    <div
                                      className={`h-2 rounded ${
                                        cvi.performance >= 80
                                          ? "bg-green-500"
                                          : cvi.performance >= 60
                                          ? "bg-yellow-500"
                                          : "bg-red-500"
                                      }`}
                                      style={{ width: `${cvi.performance}%` }}
                                    />
                                  </div>
                                  <span className="text-xs">{cvi.performance}%</span>
                                </div>
                              </td>
                              <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                {isAssigned ? (
                                  <span 
                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                                    style={{ 
                                      backgroundColor: `${assignedZone.color}25`, 
                                      color: assignedZone.color 
                                    }}
                                  >
                                    {assignedZone.name}
                                  </span>
                                ) : (
                                  <span className="text-xs text-gray-400">Non assigné</span>
                                )}
                              </td>
                              <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                {isAssignedToCurrentZone ? (
                                  <button
                                    onClick={() => handleRemoveCvi(cvi.id)}
                                    className="text-red-600 hover:text-red-900"
                                  >
                                    Retirer
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => handleAssignCvi(cvi.id)}
                                    className={`${
                                      isAssigned 
                                        ? "text-orange-600 hover:text-orange-900" 
                                        : "text-green-600 hover:text-green-900"
                                    }`}
                                    title={isAssigned ? "Réassigner à cette zone" : "Assigner à cette zone"}
                                  >
                                    {isAssigned ? "Réassigner" : "Assigner"}
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full p-6 border-2 border-dashed border-gray-300 rounded-lg">
                <MapPinIcon className="h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune zone sélectionnée</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Sélectionnez une zone dans la liste pour assigner des commerciaux
                </p>
              </div>
            )}
          </div>
        </div>
        
        {/* Submit button */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!allZonesHaveCvis() || !deadlineDate || loading}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
              !allZonesHaveCvis() || !deadlineDate || loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            }`}
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Traitement...
              </>
            ) : (
              "Enregistrer et générer la planification"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};