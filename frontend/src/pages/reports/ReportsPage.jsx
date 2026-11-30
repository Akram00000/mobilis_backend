import { useState, useEffect } from 'react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import PerformanceReport from '../../components/reports/PerformanceReport';
import VisitReport from '../../components/reports/VisitReport';
import ProspectionReport from '../../components/reports/ProspectionReport';
import {
  ChartBarIcon,
  TableCellsIcon,
  ClockIcon,
  MapPinIcon,
  UserGroupIcon,
  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const ReportsPage = () => {
  const [activeReport, setActiveReport] = useState('performance');
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
    to: new Date().toISOString().split('T')[0]
  });
  const [loading, setLoading] = useState(false);

  // Breadcrumbs for the header
  const breadcrumbs = [
    { name: 'Rapports', href: '/reports' },
  ];

  const reportTypes = [
    { 
      id: 'performance', 
      name: 'Performance', 
      description: 'Analyse des performances des commerciaux',
      icon: ChartBarIcon 
    },
    { 
      id: 'visits', 
      name: 'Visites', 
      description: 'Rapport détaillé des visites réalisées',
      icon: MapPinIcon 
    },
    { 
      id: 'prospection', 
      name: 'Prospection', 
      description: 'Statistiques sur les activités de prospection',
      icon: MagnifyingGlassIcon 
    },
    { 
      id: 'zones', 
      name: 'Couverture des Zones', 
      description: 'Analyse de la couverture par zone géographique',
      icon: TableCellsIcon 
    },
    // { 
    //   id: 'cvi', 
    //   name: 'Activité des Commerciaux', 
    //   description: 'Détail par commercial itinérant',
    //   icon: UserGroupIcon 
    // },
    // { 
    //   id: 'time', 
    //   name: 'Temps de Visite', 
    //   description: 'Analyse du temps passé chez les clients',
    //   icon: ClockIcon 
    // }
  ];

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExport = (format) => {
    setLoading(true);
    
    // Simulate export delay
    setTimeout(() => {
      setLoading(false);
      console.log(`Exporting ${activeReport} report as ${format}`);
      // In a real app, this would trigger a download
    }, 1500);
  };

  const renderActiveReport = () => {
    switch(activeReport) {
      case 'performance':
        return <PerformanceReport dateRange={dateRange} />;
      case 'visits':
        return <VisitReport dateRange={dateRange} />;
      case 'prospection':
        return <ProspectionReport dateRange={dateRange} />;
      default:
        return (
          <div className="py-12 text-center">
            <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Rapport non disponible</h3>
            <p className="mt-1 text-sm text-gray-500">
              Ce type de rapport n'est pas encore implémenté.
            </p>
          </div>
        );
    }
  };

  return (
    <div>
      <PageHeader
        title="Rapports"
        subtitle="Analyses et statistiques des activités commerciales"
        breadcrumbs={breadcrumbs}
      />
      
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Report types sidebar */}
        <div className="lg:col-span-1">
          <Card title="Types de rapports">
            <div className="space-y-2 mt-2">
              {reportTypes.map((report) => (
                <button
                  key={report.id}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center ${
                    activeReport === report.id
                      ? 'bg-green-50 text-green-700'
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setActiveReport(report.id)}
                >
                  <report.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                  <div>
                    <div className="font-medium">{report.name}</div>
                    <div className="text-xs text-gray-500">{report.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </Card>
          
          {/* <Card title="Période" className="mt-4">
            <div className="space-y-4 mt-2">
              <div>
                <label htmlFor="from" className="block text-sm font-medium text-gray-700">
                  Date de début
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CalendarIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    name="from"
                    id="from"
                    className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                    value={dateRange.from}
                    onChange={handleDateChange}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="to" className="block text-sm font-medium text-gray-700">
                  Date de fin
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CalendarIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    name="to"
                    id="to"
                    className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                    value={dateRange.to}
                    onChange={handleDateChange}
                  />
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => handleExport('pdf')}
                  disabled={loading}
                  className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Exporter...
                    </>
                  ) : (
                    <>
                      <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                      PDF
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleExport('excel')}
                  disabled={loading}
                  className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                >
                  <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                  Excel
                </button>
              </div>
            </div>
          </Card> */}
        </div>
        
        {/* Report content */}
        <div className="lg:col-span-2">
          <Card 
            title={reportTypes.find(r => r.id === activeReport)?.name || 'Rapport'} 
            noPadding={true}
          >
            {renderActiveReport()}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;