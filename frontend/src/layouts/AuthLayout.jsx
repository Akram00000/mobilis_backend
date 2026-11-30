import { Outlet, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AuthLayout = () => {
  const { currentUser, loading } = useContext(AuthContext);

  // Redirect to dashboard if already authenticated
  if (!loading && currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <img className="mx-auto h-12 w-auto" src="/ATM_Mobilis.svg.png" alt="Mobilis" />
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Mobilis CVI Manager
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;