import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  UserIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  ChartBarIcon,
  CalendarIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import StatusBadge from '../common/StatusBadge';
import useApi from '../../hooks/useApi';
import CviTracker from './CviTracker';
import PerformanceChart from '../dashboard/PerformanceChart';
import ActivityFeed from '../dashboard/ActivityFeed';

const CviDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { get, loading, error } = useApi();
  const [cvi, setCvi] = useState(null);
  const [activities, setActivities] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const fetchCviData = async () => {
      try {
        // For demonstration, using mock data
        // In a real app, uncomment this to use the API
        // const response = await get(`/cvi/${id}`);
        // setCvi(response);
        
        // Mock data for demonstration
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const mockCvi = {
          id: parseInt(id),
          name: "Ahmed Boumlik",
          email: "ahmed.boumlik@mobilis.dz",
          phone: "0555123456",
          zone: "Zone 1",
          status: "active",
          visitTarget: 15,
          visitsCompleted: 12,
          lastActive: "10:45",
          performance: 85,
          address: "123 Rue Didouche Mourad, Alger",
          joinDate: "2023-05-15",
          role: "commercial",
          assignedArea: "Alger Centre",
          currentLocation: {
            latitude: 36.7762,
            longitude: 3.0541
          }
        };
        
        setCvi(mockCvi);
        
        // Mock activities
        const mockActivities = [
          {
            id: 1,
            type: "visit",
            user: mockCvi.name,
            time: "09:30",
            salesPoint: "Mobilis Alger Centre",
            status: "completed",
            duration: "25 min"
          },
          {
            id: 2,
            type: "visit",
            user: mockCvi.name,
            time: "10:45",
            salesPoint: "Mobilis Bab Ezzouar",
            status: "completed",
            duration: "20 min"
          },
          {
            id: 3,
            type: "visit",
            user: mockCvi.name,
            time: "11:30",
            salesPoint: "Mobilis Kouba",
            status: "pending"
          },
          {
            id: 4,
            type: "alert",
            user: mockCvi.name,
            time: "12:15",
            status: "warning",
            message: "Hors zone assignée pendant 15 minutes"
          },
          {
            id: 5,
            type: "prospection",
            user: mockCvi.name,
            time: "14:00",
            salesPoint: "Nouveau PDV Blida",
            status: "completed",
            duration: "35 min"
          }
        ];
        
        setActivities(mockActivities);
        
        // Mock performance data
        const mockPerformanceData = [
          { month: "Jan", visits: 42, target: 40 },
          { month: "Feb", visits: 45, target: 45 },
          { month: "Mar", visits: 48, target: 50 },
          { month: "Apr", visits: 52, target: 55 },
          { month: "May", visits: 58, target: 60 },
          { month: "Jun", visits: 62, target: 65 }
        ];
        
        setPerformanceData(mockPerformanceData);
        
      } catch (err) {
        console.error("Error fetching CVI data:", err);
      }
    };
    
    fetchCviData();
  }, [id, get]);

  if (loading || !cvi) {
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
            Détails du Commercial
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Informations et activités du commercial
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <StatusBadge status={cvi.status} size="md" />
          <button 
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            onClick={() => navigate(`/cvi/${id}/edit`)}
          >
            Modifier
          </button>
        </div>
      </div>
      
      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px">
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === 'profile'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('profile')}
          >
            Profil
          </button>
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === 'activity'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('activity')}
          >
            Activités
          </button>
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === 'performance'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('performance')}
          >
            Performance
          </button>
          <button
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
              activeTab === 'location'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('location')}
          >
            Localisation
          </button>
        </nav>
      </div>
      
      {/* Tab Content */}
      <div className="px-4 py-5 sm:p-6">
        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <UserIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Nom Complet
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{cvi.name}</dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <EnvelopeIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Email
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{cvi.email}</dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <PhoneIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Téléphone
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{cvi.phone}</dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <MapPinIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Zone Assignée
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{cvi.zone}</dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <CalendarIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Date d'Embauche
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{cvi.joinDate}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <MapPinIcon className="h-5 w-5 mr-1 text-gray-400" />
                    Adresse
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{cvi.address}</dd>
                </div>
              </dl>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-lg font-medium text-gray-900">Performance Aujourd'hui</h4>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-sm font-medium text-gray-500">Visites Complétées</div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <div className="text-2xl font-semibold text-gray-900">{cvi.visitsCompleted}</div>
                    <div className="text-sm text-gray-500">/ {cvi.visitTarget}</div>
                  </div>
                  <div className="mt-1 w-full bg-gray-200 rounded h-2">
                    <div 
                      className="h-2 rounded bg-green-500"
                      style={{ width: `${(cvi.visitsCompleted / cvi.visitTarget) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-sm font-medium text-gray-500">Dernière Activité</div>
                  <div className="mt-1 flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-900">{cvi.lastActive}</div>
                    <ClockIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="mt-1 text-sm text-gray-500">Aujourd'hui</div>
                </div>
                
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-sm font-medium text-gray-500">Performance</div>
                  <div className="mt-1 flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{cvi.performance}%</div>
                  </div>
                  <div className="mt-1 w-full bg-gray-200 rounded h-2">
                    <div 
                      className={`h-2 rounded ${
                        cvi.performance >= 80 ? 'bg-green-500' : 
                        cvi.performance >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${cvi.performance}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-sm font-medium text-gray-500">Statut</div>
                  <div className="mt-3 flex items-center justify-center">
                    <StatusBadge status={cvi.status} size="lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">Activités Récentes</h4>
            <ActivityFeed activities={activities} />
          </div>
        )}
        
        {/* Performance Tab */}
        {activeTab === 'performance' && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">Performance Mensuelle</h4>
            <div className="h-80">
              <PerformanceChart data={performanceData} />
            </div>
            
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <ChartBarIcon className="h-8 w-8 text-green-500" />
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-500">Taux de Visite</div>
                    <div className="mt-1 text-2xl font-semibold text-gray-900">87%</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-500">
                  87% des points de vente assignés visités ce mois
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <ClockIcon className="h-8 w-8 text-blue-500" />
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-500">Temps Moyen de Visite</div>
                    <div className="mt-1 text-2xl font-semibold text-gray-900">15 min</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-500">
                  Moyenne de temps passé chez chaque PDV
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <MapPinIcon className="h-8 w-8 text-purple-500" />
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-500">PDV Visités</div>
                    <div className="mt-1 text-2xl font-semibold text-gray-900">45</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-500">
                  Nombre total de points de vente visités ce mois
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Location Tab */}
        {activeTab === 'location' && (
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">Localisation en Temps Réel</h4>
            <div className="h-96 rounded-lg overflow-hidden">
              <CviTracker cviId={cvi.id} />
            </div>
            
            <div className="mt-6">
              <h5 className="text-md font-medium text-gray-900 mb-3">Historique des Déplacements</h5>
              <div className="overflow-x-auto border rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Heure
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Localisation
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Action
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Durée
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        09:15
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Mobilis Alger Centre
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <StatusBadge status="completed" size="sm" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        25 min
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        10:30
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Mobilis Bab Ezzouar
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <StatusBadge status="completed" size="sm" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        20 min
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        11:45
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Hors zone assignée
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <StatusBadge status="warning" size="sm" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        15 min
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        14:00
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Nouveau PDV Blida
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <StatusBadge status="completed" size="sm" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        35 min
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CviDetail;