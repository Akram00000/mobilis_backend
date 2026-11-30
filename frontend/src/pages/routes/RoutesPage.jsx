import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import { 
  PlusIcon, 
  MapIcon, 
  CalendarIcon, 
  UserIcon, 
  ClockIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlayIcon 
} from '@heroicons/react/24/outline';

const RoutesPage = () => {
  const [routes, setRoutes] = useState([
    {
      id: 1,
      name: "Route Alger Centre",
      date: "2025-03-20",
      status: "pending",
      salesPointsCount: 5,
      assignedTo: "Ahmed Boumlik"
    },
    {
      id: 2,
      name: "Route Oran",
      date: "2025-03-21",
      status: "in_progress",
      salesPointsCount: 8,
      assignedTo: "Karim Benzarti"
    },
    {
      id: 3,
      name: "Route Constantine",
      date: "2025-03-19",
      status: "completed",
      salesPointsCount: 6,
      assignedTo: "Leila Bouaziz"
    },
    {
      id: 4,
      name: "Route Annaba",
      date: "2025-03-22",
      status: "pending",
      salesPointsCount: 4,
      assignedTo: "Sofiane Feghouli"
    },
    {
      id: 5,
      name: "Route Blida",
      date: "2025-03-18",
      status: "cancelled",
      salesPointsCount: 3,
      assignedTo: "Selma Rahmi"
    }
  ]);

  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: 'Itinéraires', href: '/routes' },
  ];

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
            {status}
          </span>
        );
    }
  };

  return (
    <div>
      <PageHeader
        title="Itinéraires"
        subtitle="Gestion des itinéraires de visite"
        breadcrumbs={breadcrumbs}
        actions={
          <Link
            to="/routes/new"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
            Créer un Itinéraire
          </Link>
        }
      />
      
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {routes.map((route) => (
          <Link key={route.id} to={`/routes/${route.id}`}>
            <Card className="hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-medium text-gray-900">{route.name}</h3>
                {getStatusBadge(route.status)}
              </div>
              
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <CalendarIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-500">
                    {new Date(route.date).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex items-center">
                  <MapIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-500">
                    {route.salesPointsCount} Points
                  </span>
                </div>
                
                <div className="flex items-center col-span-2">
                  <UserIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-500">
                    {route.assignedTo}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 flex justify-end">
                <ArrowRightIcon className="h-5 w-5 text-green-500" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RoutesPage;