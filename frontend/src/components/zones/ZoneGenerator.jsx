import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useAlert } from "../../context/AlertContext";
import useApi from "../../hooks/useApi";
import {
  DocumentArrowUpIcon,
  MapPinIcon,
  ScaleIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ChartPieIcon,
} from "@heroicons/react/24/outline";

const ZoneGenerator = ({ onZonesGenerated }) => {
  const { currentUser } = useContext(AuthContext);
  const { success, error: showError } = useAlert();
  const { post, get, loading } = useApi();

  const [formData, setFormData] = useState({
    numberOfZones: 5,
    balanceType: "balanced",
    latColumn: "latitude",
    lonColumn: "longitude",
  });

  const [csvFile, setCsvFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [wilayas, setWilayas] = useState([]);
  const [selectedWilaya, setSelectedWilaya] = useState("");
  const [generationStatus, setGenerationStatus] = useState({
    status: "idle", // idle, generating, success, error
    message: "",
    zonesCreated: 0,
    errors: [],
  });

  // A manager always works on the wilaya stored in their account (the API enforces it).
  const managerWilaya = { id: "", name: currentUser?.wilaya || "—" };

  // Fetch wilayas for admin users
  useEffect(() => {
    const fetchWilayas = async () => {
      if (currentUser?.role === "admin") {
        try {
          // For demo purposes, we'll use a static list that includes our placeholder

          const response = await get("/GetWilayas/");
          if (response && response.wilayas) {
            setWilayas(response.wilayas);
          }
        } catch (err) {
          console.error("Failed to fetch wilayas:", err);
          showError("Impossible de récupérer la liste des wilayas");
        }
      }
    };

    fetchWilayas();
  }, [currentUser?.role, get, showError]);

  // For managers, auto-select their wilaya
  useEffect(() => {
    if (currentUser?.role === "manager") {
      // Use our placeholder for the manager
      setSelectedWilaya(currentUser.id);
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCsvFile(file);
      setFileName(file.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.numberOfZones || formData.numberOfZones < 2) {
      showError("Veuillez spécifier au moins 2 zones à créer");
      return;
    }

    if (currentUser?.role === "admin" && !selectedWilaya) {
      showError("Veuillez sélectionner une wilaya");
      return;
    }

    // For manager, always use the manager's wilaya
    const wilayaToUse =
      currentUser?.role === "manager" ? managerWilaya.id : selectedWilaya;

    setGenerationStatus({
      status: "generating",
      message: "Génération des zones en cours...",
      zonesCreated: 0,
      errors: [],
    });

    try {
      // Create form data for file upload
      const apiFormData = new FormData();
      // The CSV is optional: without one, the wilaya's existing points of sale are zoned.
      if (csvFile) apiFormData.append("csv_file", csvFile);
      apiFormData.append("number_of_zones", formData.numberOfZones);
      apiFormData.append("balance_type", formData.balanceType);
      apiFormData.append("lat_col", formData.latColumn);
      apiFormData.append("lon_col", formData.lonColumn);

      if (wilayaToUse) {
        apiFormData.append("wilaya_id", wilayaToUse);
      }

      // For debugging - check if FormData contains values
      // Call the API
      const token = localStorage.getItem("accessToken"); // or however you store it

      const res = await fetch("/api/GenerateZones/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: apiFormData,
      });
      const response = await res.json().catch(() => ({}));
      if (res.ok && response.success) {
        setGenerationStatus({
          status: "success",
          message: `${response.zones_created} zones ont été créées avec succès!`,
          zonesCreated: response.zones_created,
          errors: response.errors || [],
        });

        success(`${response.zones_created} zones générées avec succès`);

        if (onZonesGenerated && typeof onZonesGenerated === "function") {
          onZonesGenerated(response);
        }
      } else {
        setGenerationStatus({
          status: "error",
          message: response.error || "La génération des zones a échoué",
          zonesCreated: 0,
          errors: response.errors || [],
        });

        showError("Erreur lors de la génération des zones");
      }
    } catch (err) {
      console.error("Zone generation error:", err);
      setGenerationStatus({
        status: "error",
        message:
          err.message ||
          "Une erreur s'est produite lors de la génération des zones",
        zonesCreated: 0,
        errors: [],
      });

      showError(err.message || "Erreur lors de la génération des zones");
    }
  };

  const resetForm = () => {
    setFormData({
      numberOfZones: 5,
      balanceType: "balanced",
      latColumn: "latitude",
      lonColumn: "longitude",
    });
    setCsvFile(null);
    setFileName("");
    setGenerationStatus({
      status: "idle",
      message: "",
      zonesCreated: 0,
      errors: [],
    });
  };

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
        <h3 className="text-lg font-medium leading-6 text-gray-900">
          Générateur de Zones
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Créez des zones commerciales optimisées à partir d'un fichier CSV des
          points de vente
        </p>
      </div>

      <div className="p-6">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Wilaya selection for admin */}
            {currentUser?.role === "admin" && (
              <div>
                <label
                  htmlFor="wilaya"
                  className="block text-sm font-medium text-gray-700"
                >
                  Wilaya
                </label>
                <select
                  id="wilaya"
                  name="wilaya"
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                  value={selectedWilaya}
                  onChange={(e) => setSelectedWilaya(e.target.value)}
                  required
                >
                  <option value="">Sélectionner une wilaya</option>
                  {wilayas.map((wilaya) => (
                    <option key={wilaya.id} value={wilaya.id}>
                      {wilaya.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Manager's assigned wilaya display */}
            {currentUser?.role === "manager" && (
              <div className="flex items-center text-sm bg-gray-50 p-3 rounded">
                <MapPinIcon className="mr-2 h-5 w-5 text-gray-400" />
                <span className="text-gray-700">
                  Wilaya assignée:{" "}
                  <span className="font-medium text-gray-900">
                    {managerWilaya.name}
                  </span>
                </span>
              </div>
            )}

            {/* Number of zones */}
            <div>
              <label
                htmlFor="numberOfZones"
                className="block text-sm font-medium text-gray-700"
              >
                Nombre de zones à créer
              </label>
              <input
                type="number"
                id="numberOfZones"
                name="numberOfZones"
                min="2"
                max="20"
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                value={formData.numberOfZones}
                onChange={handleInputChange}
                required
              />
              <p className="mt-1 text-xs text-gray-500">
                Définissez le nombre de zones dans lesquelles les points de
                vente seront répartis (2-20)
              </p>
            </div>

            {/* Balance type */}
            <div>
              <label
                htmlFor="balanceType"
                className="block text-sm font-medium text-gray-700"
              >
                Type d'équilibrage
              </label>
              <select
                id="balanceType"
                name="balanceType"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                value={formData.balanceType}
                onChange={handleInputChange}
              >
                <option value="balanced">Équilibré</option>
                <option value="points">Nombre de points</option>
                <option value="distance">Distance</option>
              </select>
              <p className="mt-1 text-xs text-gray-500">
                Points: équilibre le nombre de PDV par zone | Distance: minimise
                les distances | Équilibré: combine les deux
              </p>
            </div>

            {/* CSV file upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Fichier CSV de points de vente (optionnel)
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <DocumentArrowUpIcon className="mx-auto h-12 w-12 text-gray-400" />

                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="csv-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-green-600 hover:text-green-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-green-500"
                    >
                      <span>Télécharger un fichier CSV</span>
                      <input
                        id="csv-upload"
                        name="csv-upload"
                        type="file"
                        className="sr-only"
                        accept=".csv"
                        onChange={handleFileChange}
                      />
                    </label>
                    <p className="pl-1">ou glisser-déposer</p>
                  </div>

                  <p className="text-xs text-gray-500">
                    Sans fichier, les points de vente déjà enregistrés pour la wilaya sont utilisés. CSV : colonnes name, latitude, longitude
                  </p>

                  {fileName && (
                    <p className="text-sm font-medium text-green-600">
                      {fileName}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Advanced settings (column names) */}
            <div>
              <details className="mt-2">
                <summary className="text-sm font-medium text-gray-700 cursor-pointer">
                  Paramètres avancés
                </summary>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="latColumn"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Nom de colonne de latitude
                    </label>
                    <input
                      type="text"
                      id="latColumn"
                      name="latColumn"
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      value={formData.latColumn}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lonColumn"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Nom de colonne de longitude
                    </label>
                    <input
                      type="text"
                      id="lonColumn"
                      name="lonColumn"
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      value={formData.lonColumn}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </details>
            </div>

            {/* Generation status */}
            {generationStatus.status !== "idle" && (
              <div
                className={`p-4 rounded-md ${
                  generationStatus.status === "generating"
                    ? "bg-blue-50"
                    : generationStatus.status === "success"
                    ? "bg-green-50"
                    : "bg-red-50"
                }`}
              >
                <div className="flex">
                  <div className="flex-shrink-0">
                    {generationStatus.status === "generating" && (
                      <ArrowPathIcon className="h-5 w-5 text-blue-400 animate-spin" />
                    )}
                    {generationStatus.status === "success" && (
                      <CheckCircleIcon className="h-5 w-5 text-green-400" />
                    )}
                    {generationStatus.status === "error" && (
                      <ChartPieIcon className="h-5 w-5 text-red-400" />
                    )}
                  </div>
                  <div className="ml-3">
                    <h3
                      className={`text-sm font-medium ${
                        generationStatus.status === "generating"
                          ? "text-blue-800"
                          : generationStatus.status === "success"
                          ? "text-green-800"
                          : "text-red-800"
                      }`}
                    >
                      {generationStatus.status === "generating"
                        ? "Génération en cours"
                        : generationStatus.status === "success"
                        ? "Génération réussie"
                        : "Erreur de génération"}
                    </h3>
                    <div
                      className={`mt-2 text-sm ${
                        generationStatus.status === "generating"
                          ? "text-blue-700"
                          : generationStatus.status === "success"
                          ? "text-green-700"
                          : "text-red-700"
                      }`}
                    >
                      <p>{generationStatus.message}</p>
                    </div>

                    {/* Show errors if any */}
                    {generationStatus.errors &&
                      generationStatus.errors.length > 0 && (
                        <div className="mt-2">
                          <h4 className="text-sm font-medium text-red-800">
                            Erreurs:
                          </h4>
                          <ul className="mt-1 text-xs text-red-700 list-disc list-inside">
                            {generationStatus.errors.map((err, index) => (
                              <li key={index}>
                                {err.error ||
                                  err.message ||
                                  JSON.stringify(err)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                </div>
              </div>
            )}

            {/* Form actions */}
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                onClick={resetForm}
                disabled={loading || generationStatus.status === "generating"}
              >
                Réinitialiser
              </button>

              <button
                type="submit"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                disabled={loading || generationStatus.status === "generating"}
              >
                {loading || generationStatus.status === "generating" ? (
                  <>
                    <ArrowPathIcon className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                    Génération...
                  </>
                ) : (
                  <>
                    <ScaleIcon className="-ml-1 mr-2 h-5 w-5" />
                    Générer les zones
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ZoneGenerator;
