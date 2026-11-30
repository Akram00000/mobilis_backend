import { useState, useEffect } from 'react';
import { 
  CalendarIcon, 
  MapPinIcon, 
  UserCircleIcon, 
  ArrowPathIcon, 
  CheckCircleIcon,
  ClockIcon,
  ChevronRightIcon,
  DocumentTextIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';
import Card from '../../components/common/Card';

const VisitScheduleGenerator = ({ wilayaId, zoneId, deadline, onGenerated }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [schedule, setSchedule] = useState(null);
  const [optimizationLevel, setOptimizationLevel] = useState('balanced');
  const [generationStatus, setGenerationStatus] = useState({
    status: 'idle', // idle, generating, completed, error
    progress: 0,
    message: ''
  });
  
  useEffect(() => {
    // If we have a pre-generated schedule, load it
    const loadSchedule = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // In a real app, fetch from API
        // const response = await api.get(`/wilayas/${wilayaId}/zones/${zoneId}/schedule?deadline=${deadline}`);
        
        // Mock data
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Check if a schedule exists - if not, we'll need to generate it
        setSchedule(null); // Assume we need to generate
        setGenerationStatus({
          status: 'idle',
          progress: 0,
          message: 'Prêt à générer la planification'
        });
        
      } catch (err) {
        setError("Erreur lors du chargement des données");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    loadSchedule();
  }, [wilayaId, zoneId, deadline]);
  
  const handleGenerateSchedule = async () => {
    setGenerationStatus({
      status: 'generating',
      progress: 5,
      message: 'Initialisation du processus...'
    });
    
    try {
      // In a real app, this would be a call to the API endpoint
      // await api.post(`/wilayas/${wilayaId}/zones/${zoneId}/schedule/generate`, {
      //   deadline,
      //   optimizationLevel
      // });
      
      // Mock the step-by-step generation process with progress updates
      await new Promise(resolve => setTimeout(resolve, 1000));
      setGenerationStatus({
        status: 'generating',
        progress: 20,
        message: 'Analyse des points de vente...'
      });
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      setGenerationStatus({
        status: 'generating',
        progress: 40,
        message: 'Calcul des distances et temps de trajet...'
      });
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      setGenerationStatus({
        status: 'generating',
        progress: 60,
        message: 'Optimisation des itinéraires...'
      });
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      setGenerationStatus({
        status: 'generating',
        progress: 80,
        message: 'Création du planning des visites...'
      });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock a generated schedule
      const mockSchedule = {
        zoneId,
        zoneName: 'Zone Alger Centre',
        deadline,
        generatedAt: new Date().toISOString(),
        optimizationLevel,
        cvis: [
          {
            id: 1,
            name: 'Ahmed Boumlik',
            totalAssignedPdvs: 42,
            routes: [
              {
                date: '2025-05-05',
                salesPoints: [
                  { id: 101, name: 'Mobilis Alger Centre', time: '09:00', duration: '00:30' },
                  { id: 102, name: 'Mobilis Didouche Mourad', time: '10:00', duration: '00:45' },
                  { id: 103, name: 'Mobilis Bab El Oued', time: '11:15', duration: '00:30' },
                  { id: 104, name: 'Mobilis Bologhine', time: '12:15', duration: '00:30' },
                ],
                totalDistance: 8.2,
                totalDuration: '03:45'
              },
              {
                date: '2025-05-06',
                salesPoints: [
                  { id: 105, name: 'Mobilis Kouba', time: '09:00', duration: '00:45' },
                  { id: 106, name: 'Mobilis El Biar', time: '10:15', duration: '00:30' },
                  { id: 107, name: 'Mobilis Birkhadem', time: '11:15', duration: '00:45' },
                  { id: 108, name: 'Mobilis Ben Aknoun', time: '12:30', duration: '00:30' },
                ],
                totalDistance: 12.5,
                totalDuration: '04:00'
              }
            ]
          },
          {
            id: 2,
            name: 'Karim Benzarti',
            totalAssignedPdvs: 38,
            routes: [
              {
                date: '2025-05-05',
                salesPoints: [
                  { id: 201, name: 'Mobilis Hydra', time: '09:00', duration: '00:45' },
                  { id: 202, name: 'Mobilis Sidi M\'Hamed', time: '10:15', duration: '00:30' },
                  { id: 203, name: 'Mobilis 1er Mai', time: '11:15', duration: '00:45' },
                ],
                totalDistance: 7.8,
                totalDuration: '03:15'
              },
              {
                date: '2025-05-06',
                salesPoints: [
                  { id: 204, name: 'Mobilis Hussein Dey', time: '09:00', duration: '00:30' },
                  { id: 205, name: 'Mobilis Belouizdad', time: '10:00', duration: '00:45' },
                  { id: 206, name: 'Mobilis El Madania', time: '11:15', duration: '00:30' },
                  { id: 207, name: 'Mobilis El Mouradia', time: '12:15', duration: '00:30' },
                ],
                totalDistance: 10.3,
                totalDuration: '03:45'
              }
            ]
          }
        ],
        statistics: {
          totalSalesPoints: 80,
          totalAssigned: 80,
          totalRoutes: 4,
          averagePointsPerDay: 3.8,
          averageDistancePerDay: 9.7,
          coverage: '100%'
        }
      };
      
      setSchedule(mockSchedule);
      setGenerationStatus({
        status: 'completed',
        progress: 100,
        message: 'Génération terminée avec succès'
      });
      
      // Notify parent component if needed
      if (onGenerated) {
        onGenerated(mockSchedule);
      }
      
    } catch (err) {
      setGenerationStatus({
        status: 'error',
        progress: 0,
        message: 'Erreur lors de la génération: ' + err.message
      });
      setError('Erreur lors de la génération du planning');
      console.error(err);
    }
  };
  
  const handleOptimizationChange = (e) => {
    setOptimizationLevel(e.target.value);
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-t-4 border-gray-200 rounded-full loader border-t-green-600 animate-spin"></div>
      </div>
    );
  }
  
  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
        <h3 className="text-lg font-medium leading-6 text-gray-900">
          Générateur de Planning de Visites
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Génération automatique du planning de visites jusqu'au {formatDate(deadline)}
        </p>
      </div>
      
      <div className="p-6">
        {error && (
          <div className="rounded-md bg-red-50 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Erreur</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {!schedule && generationStatus.status !== 'generating' && (
          <div className="mb-6 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <h4 className="text-sm font-medium text-yellow-800 flex items-center">
              <CalendarIcon className="h-5 w-5 mr-2 text-yellow-600" />
              Aucun planning généré
            </h4>
            <p className="mt-2 text-sm text-yellow-700">
              Utilisez le générateur pour créer automatiquement un planning optimisé des visites pour les commerciaux assignés.
            </p>
            
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="optimization-level" className="block text-sm font-medium text-gray-700">
                  Niveau d'optimisation
                </label>
                <select
                  id="optimization-level"
                  name="optimization-level"
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                  value={optimizationLevel}
                  onChange={handleOptimizationChange}
                >
                  <option value="distance">Priorité à la distance</option>
                  <option value="balanced">Équilibré</option>
                  <option value="workload">Priorité à la charge de travail</option>
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  {optimizationLevel === 'distance' && "Minimise la distance parcourue par les commerciaux."}
                  {optimizationLevel === 'balanced' && "Équilibre entre distance parcourue et charge de travail."}
                  {optimizationLevel === 'workload' && "Répartit équitablement la charge de travail entre les commerciaux."}
                </p>
              </div>
              
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleGenerateSchedule}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  <AdjustmentsHorizontalIcon className="h-5 w-5 mr-2" />
                  Générer le planning
                </button>
              </div>
            </div>
          </div>
        )}
        
        {generationStatus.status === 'generating' && (
          <div className="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h4 className="text-sm font-medium text-blue-800 flex items-center">
              <ArrowPathIcon className="h-5 w-5 mr-2 text-blue-600 animate-spin" />
              Génération en cours...
            </h4>
            <div className="mt-2">
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-blue-700">
                      {generationStatus.message}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-blue-700">
                    {generationStatus.progress}%
                  </div>
                </div>
                <div className="overflow-hidden h-3 mb-4 text-xs flex rounded bg-blue-200">
                  <div
                    style={{ width: `${generationStatus.progress}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500 transition-all duration-500"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* If schedule is generated, show summary (not cut off, so not editing here) */}
        {/* ... existing code ... */}
      </div>
    </div>
  );
};

export default VisitScheduleGenerator;