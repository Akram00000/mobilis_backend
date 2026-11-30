// src/components/common/RoleTester.jsx
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

const RoleTester = () => {
  const { currentUser, isAdmin, isManager, isSupervisor, hasPermission } = useContext(AuthContext);
  
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-medium mb-4">Informations sur le Rôle Actuel</h2>
      <div className="space-y-2">
        <p><span className="font-medium">Utilisateur:</span> {currentUser?.name}</p>
        <p><span className="font-medium">Email:</span> {currentUser?.email}</p>
        <p><span className="font-medium">Rôle:</span> {currentUser?.role}</p>
        <p><span className="font-medium">isAdmin():</span> {isAdmin() ? 'Oui' : 'Non'}</p>
        <p><span className="font-medium">isManager():</span> {isManager() ? 'Oui' : 'Non'}</p>
        <p><span className="font-medium">isSupervisor():</span> {isSupervisor() ? 'Oui' : 'Non'}</p>
        <p><span className="font-medium">Permissions:</span> {currentUser?.permissions?.join(', ') || 'Aucune'}</p>
      </div>
    </div>
  );
};

export default RoleTester;