import { useState } from 'react';
import { 
  DocumentAddIcon, 
  CheckCircleIcon, 
  ExclamationCircleIcon,
  XIcon,
  InformationCircleIcon
} from '@heroicons/react/outline';

const SalesPointImport = () => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [preview, setPreview] = useState(null);
  const [importStatus, setImportStatus] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  
  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    
    if (!selectedFile) {
      return;
    }
    
    if (!selectedFile.name.endsWith('.csv')) {
      setError('Veuillez sélectionner un fichier CSV');
      setFile(null);
      setFileName('');
      return;
    }
    
    setFile(selectedFile);
    setFileName(selectedFile.name);
    setError(null);
    
    // Read file for preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      
      // Parse CSV for preview (basic parsing for UI)
      const lines = content.split('\\n');
      if (lines.length > 0) {
        const headers = lines[0].split(',');
        const previewRows = [];
        
        // Get up to 5 rows for preview
        for (let i = 1; i < Math.min(lines.length, 6); i++) {
          if (lines[i].trim() === '') continue;
          
          const values = lines[i].split(',');
          const row = {};
          
          headers.forEach((header, index) => {
            row[header.trim()] = values[index]?.trim() || '';
          });
          
          previewRows.push(row);
        }
        
        setPreview({
          headers: headers.map(h => h.trim()),
          rows: previewRows
        });
      }
    };
    
    reader.readAsText(selectedFile);
  };
  
  // Handle file upload
  const handleUpload = async () => {
    if (!file) {
      setError('Veuillez sélectionner un fichier');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // In a real application, you would use FormData and make an API call
      // Here we'll simulate the upload process
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful import
      setImportStatus({
        success: true,
        total: 120,
        imported: 115,
        errors: 5,
        details: [
          'Ligne 24: Coordonnées GPS invalides',
          'Ligne 56: Nom du point de vente manquant',
          'Ligne 78: Commune invalide',
          'Ligne 92: Format incorrect',
          'Ligne 110: Numéro de registre de commerce manquant'
        ]
      });
      
      // Open result modal
      setModalOpen(true);
      
      // Reset form
      setFile(null);
      setFileName('');
      setPreview(null);
      
    } catch (err) {
      setError('Erreur lors de l\'importation du fichier');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
        <h3 className="text-lg font-medium leading-6 text-gray-900">Importer des Points de Vente</h3>
        <p className="mt-1 text-sm text-gray-500">
          Importez vos points de vente à partir d'un fichier CSV
        </p>
      </div>
      
      <div className="px-4 py-5 sm:p-6">
        {/* Help section */}
        <div className="bg-blue-50 p-4 rounded-md mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <InformationCircleIcon className="h-5 w-5 text-blue-400" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">Format de fichier requis</h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>Le fichier CSV doit contenir les colonnes suivantes :</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>nom du point de vente (obligatoire)</li>
                  <li>latitude (obligatoire)</li>
                  <li>longitude (obligatoire)</li>
                  <li>commune (obligatoire)</li>
                  <li>wilaya (obligatoire)</li>
                  <li>daira (obligatoire)</li>
                  <li>numéro de registre (optionnel)</li>
                  <li>numéro de carte fiscale (optionnel)</li>
                </ul>
                <a 
                  href="/template_pdv.csv" 
                  download 
                  className="mt-3 inline-flex items-center text-sm text-blue-600 hover:text-blue-500"
                >
                  Télécharger un modèle de fichier
                  <svg className="ml-1 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Upload section */}
        <div className="mt-4">
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <DocumentAddIcon className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-green-600 hover:text-green-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-green-500">
                  <span>Sélectionner un fichier</span>
                  <input 
                    id="file-upload" 
                    name="file-upload" 
                    type="file" 
                    accept=".csv" 
                    className="sr-only" 
                    onChange={handleFileChange}
                  />
                </label>
                <p className="pl-1">ou déposer le fichier ici</p>
              </div>
              <p className="text-xs text-gray-500">
                CSV uniquement, max 10MB
              </p>
            </div>
          </div>
        </div>
        
        {/* Selected file */}
        {fileName && (
          <div className="mt-4 flex items-center justify-between p-3 bg-gray-50 rounded-md">
            <div className="flex items-center">
              <svg className="h-6 w-6 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-sm text-gray-500">{fileName}</span>
            </div>
            <button 
              type="button" 
              className="text-gray-400 hover:text-gray-500"
              onClick={() => {
                setFile(null);
                setFileName('');
                setPreview(null);
              }}
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>
        )}
        
        {/* Error message */}
        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <ExclamationCircleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
              </div>
              <div className="ml-3">
                <p className="text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Preview section */}
        {preview && (
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-700">Aperçu des données</h4>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {preview.headers.slice(0, 5).map((header, index) => (
                      <th 
                        key={index} 
                        scope="col" 
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        {header}
                      </th>
                    ))}
                    {preview.headers.length > 5 && (
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ...
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {preview.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {preview.headers.slice(0, 5).map((header, colIndex) => (
                        <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {row[header] || '-'}
                        </td>
                      ))}
                      {preview.headers.length > 5 && (
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ...
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-2 text-xs text-gray-500">
              Affichage des 5 premières lignes uniquement. L'importation traitera toutes les lignes du fichier.
            </div>
          </div>
        )}
        
        {/* Action buttons */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Annuler
          </button>
          <button
            type="button"
            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            onClick={handleUpload}
            disabled={!file || loading}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Importation...
              </>
            ) : 'Importer'}
          </button>
        </div>
      </div>
      
      {/* Result Modal */}
      {modalOpen && importStatus && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div>
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                  <CheckCircleIcon className="h-6 w-6 text-green-600" aria-hidden="true" />
                </div>
                <div className="mt-3 text-center sm:mt-5">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Importation terminée
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Sur {importStatus.total} points de vente, {importStatus.imported} ont été importés avec succès. {importStatus.errors} erreurs ont été détectées.
                    </p>
                  </div>
                </div>
                
                {importStatus.errors > 0 && (
                  <div className="mt-4">
                    <div className="bg-red-50 p-4 rounded-md">
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <ExclamationCircleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
                        </div>
                        <div className="ml-3">
                          <h3 className="text-sm font-medium text-red-800">Erreurs détectées</h3>
                          <div className="mt-2 text-sm text-red-700">
                            <ul className="list-disc pl-5 space-y-1">
                              {importStatus.details.map((error, index) => (
                                <li key={index}>{error}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:col-start-2 sm:text-sm"
                  onClick={() => setModalOpen(false)}
                >
                  Terminer
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:mt-0 sm:col-start-1 sm:text-sm"
                  onClick={() => setModalOpen(false)}
                >
                  Télécharger le rapport
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesPointImport;