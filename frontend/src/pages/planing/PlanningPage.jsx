import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../services/api";
import {
  CalendarIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

const PlanningPage = () => {
  const { currentUser } = useContext(AuthContext);
  const [cvis, setCvis] = useState([]);
  const [selectedCvi, setSelectedCvi] = useState("");
  const [deadline, setDeadline] = useState("");
  const [visitPlan, setVisitPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingCvis, setLoadingCvis] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoadingCvis(true);
        setError(null);
        
        const response = await api.get("/GetUsers/");
        
        const users = Array.isArray(response) ? response : response.users || [];
        
        const agents = users.filter(user => user.role === "agent");
        console.log("Fetched agents:", agents);
        setCvis(agents); 
        
        if (agents.length > 0) {
          setSelectedCvi(agents[0].id);
        }
      } catch (err) {
        console.error("Error fetching CVIs:", err);
        setError(err.message === "Timeout exceeded" 
          ? "La requête a pris trop de temps, veuillez réessayer" 
          : "Erreur lors du chargement des CVIs");
      } finally {
        setLoadingCvis(false);
      }
    };
    
    if (currentUser?.role === "manager" || currentUser?.role === "admin") {
      fetchUsers();
    }
  }, [currentUser]);

  // Handle plan generation
  const handleGeneratePlan = async () => {
    if (!selectedCvi || !deadline) {
      setError("Veuillez sélectionner un CVI et une date limite");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        cvi: selectedCvi,
        deadline,
        speed_kmph: 30, // average urban driving speed in Algiers
        remake: true,
      };
      const token = await localStorage.getItem("accessToken");
      const response = await fetch("/api/MakePlanning/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Erreur ${response.status}`);
      }
      setVisitPlan(data);
      setSuccess("Plan généré : vérifiez-le puis validez-le pour l'envoyer à l'agent");
    } catch (err) {
      setError(err.message || "Erreur lors de la génération du plan");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle plan validation
  const handleValidatePlan = async () => {
    if (!selectedCvi) {
      setError("Veuillez sélectionner un CVI");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        cvi: selectedCvi,
      };
      const response = await api.post("/ValidatePlanning/", payload);
      setSuccess(response.message || "Plan validé");
      setVisitPlan(null); // Clear plan after validation
    } catch (err) {
      setError(err.message || "Erreur lors de la validation du plan");
    } finally {
      setLoading(false);
    }
  };

  // Retry fetching CVIs
  const retryFetchCvis = () => {
    if (currentUser?.role === "manager" || currentUser?.role === "admin") {
      setError(null);
      const fetchUsers = async () => {
        try {
          setLoadingCvis(true);
          const response = await api.get("/GetUsers/");
          const agents = (response.users || []).filter(user => user.role === "agent");
          setCvis(agents);
        } catch (err) {
          setError("Erreur lors du chargement des CVIs");
          console.error(err);
        } finally {
          setLoadingCvis(false);
        }
      };
      fetchUsers();
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold text-gray-900">
        Planification des Visites
      </h1>
      <p className="mt-1 text-sm text-gray-500">
        Générez et validez les plans de visite pour les commerciaux itinérants.
      </p>

      {/* Error/Success Messages */}
      {error && (
        <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-5 w-5 mr-2" />
            <div>
              <strong className="font-bold">Erreur: </strong>
              <span>{error}</span>
              {error.includes("temps") && (
                <button 
                  onClick={retryFetchCvis}
                  className="ml-2 text-sm underline hover:text-red-800"
                >
                  Réessayer
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {success && (
        <div className="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative">
          <strong className="font-bold">Succès: </strong>
          <span>{success}</span>
        </div>
      )}

      {/* Form Section */}
      <div className="mt-6 bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            Générer un nouveau plan
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cvi"
                className="block text-sm font-medium text-gray-700"
              >
                Commercial Itinérant
              </label>
              {loadingCvis ? (
                <div className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm sm:text-sm py-2 px-3 text-gray-500">
                  Chargement des CVIs...
                </div>
              ) : (
                <select
                  id="cvi"
                  value={selectedCvi}
                  onChange={(e) => setSelectedCvi(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm"
                  disabled={loading || loadingCvis}
                >
                  <option value="">Sélectionner un CVI</option>
                  {cvis.length > 0 ? (
                    cvis.map((cvi) => (
                      <option key={cvi.id} value={cvi.id}>
                        {cvi.email || `CVI ${cvi.id.substring(0, 8)}`}
                      </option>
                    ))
                  ) : (
                    <option value="" disabled>
                      Aucun CVI disponible
                    </option>
                  )}
                </select>
              )}
            </div>
            <div>
              <label
                htmlFor="deadline"
                className="block text-sm font-medium text-gray-700"
              >
                Date Limite
              </label>
              <input
                type="date"
                id="deadline"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm"
                disabled={loading}
              />
            </div>
          </div>
          <div className="mt-6">
            <button
              onClick={handleGeneratePlan}
              disabled={loading || loadingCvis || !selectedCvi}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <ArrowPathIcon className="h-5 w-5 mr-2 animate-spin" />
                  Génération en cours...
                </>
              ) : (
                <>
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  Générer le Plan
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Visit Plan Display */}
      {visitPlan && (
        <div className="mt-8">
          <div className="bg-white shadow sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Plan de Visites
                </h3>
                <div>
                  <button
                    onClick={handleGeneratePlan}
                    disabled={loading}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:bg-gray-400 disabled:cursor-not-allowed mr-2"
                  >
                    <ArrowPathIcon
                      className="h-5 w-5 mr-2"
                      aria-hidden="true"
                    />
                    Régénérer
                  </button>
                  <button
                    onClick={handleValidatePlan}
                    disabled={loading}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    <CheckCircleIcon
                      className="h-5 w-5 mr-2"
                      aria-hidden="true"
                    />
                    Valider le Plan
                  </button>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-600">
                  Nombre de visites: {visitPlan.visits_number} | Nombre de
                  jours: {visitPlan.number_of_days} | Points de vente:{" "}
                  {visitPlan.number_of_points}
                </p>
                {visitPlan.warning && (
                  <p className="text-sm text-yellow-600 mt-2">
                    <ExclamationTriangleIcon className="h-4 w-4 inline mr-1" />
                    Avertissement: {visitPlan.warning}
                  </p>
                )}
              </div>
              <div className="mt-6 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                      >
                        Jour
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Itinéraire
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {visitPlan.visits.map((dayPlan, index) => (
                      <tr key={index}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          Jour {index + 1}
                          {visitPlan.days?.[index]?.date && (
                            <span className="block text-xs font-normal text-gray-500">
                              {new Date(visitPlan.days[index].date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "short" })}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-4 text-sm text-gray-500">
                          {dayPlan.join(" → ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanningPage;