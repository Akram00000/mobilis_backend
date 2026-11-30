import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Suspense } from "react";
import { AuthProvider } from "./context/AuthContext";
import { AlertProvider } from "./context/AlertContext";
import AlertStack from "./components/common/AlertStack";

// Layouts
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import ErrorLayout from "./layouts/ErrorLayout";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import RegisterPage from "./pages/auth/RegisterPage";

// Loading component for suspense fallback
const Loading = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-100">
    <div className="w-12 h-12 border-4 border-t-4 border-gray-200 rounded-full loader border-t-green-600 animate-spin"></div>
  </div>
);

// Import all components explicitly to avoid lazy loading issues
import DashboardPage from "./pages/dashboard/DashboardPage";
import CviListPage from "./pages/cvi/CviListPage";
import CviDetailPage from "./pages/cvi/CviDetailPage";
import CviMapPage from "./pages/cvi/CviMapPage";
import SalesPointsPage from "./pages/sales-points/SalesPointsPage";
import SalesPointDetailPage from "./pages/sales-points/SalesPointDetailPage";
import ZonesPage from "./pages/zones/ZonesPage";
import ZoneDetailPage from "./pages/zones/ZoneDetailPage";
import ReportsPage from "./pages/reports/ReportsPage";
import RoutesPage from "./pages/routes/RoutesPage";
import RouteDetailPage from "./pages/routes/RouteDetailPage";
import ProspectionPage from "./pages/prospection/ProspectionPage";
import ProspectionDetailPage from "./pages/prospection/ProspectionDetailPage";
import SettingsPage from "./pages/settings/SettingsPage";
import ErrorPage from "./pages/ErrorPage";
import PlanningPage from "./pages/planing/PlanningPage";

function App() {
  // In App.jsx

  // Admin token
  const adminToken =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwibmFtZSI6IkFkbWluIFVzZXIiLCJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIiwicGVybWlzc2lvbnMiOlsiYWxsIl0sImV4cCI6MTc0ODI5ODMzNH0.XdofdzSYDIj8282xGROPhL_1A34UDfX3VHpeVEkOBQA";

  // Manager token
  const managerToken =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyIiwibmFtZSI6Ik1hbmFnZXIgVXNlciIsImVtYWlsIjoibWFuYWdlckBleGFtcGxlLmNvbSIsInJvbGUiOiJtYW5hZ2VyIiwicGVybWlzc2lvbnMiOlsibWFuYWdlX2N2aSIsIm1hbmFnZV96b25lcyJdLCJleHAiOjE3NDgyOTgzMzR9.XdofdzSYDIj8282xGROPhL_1A34UDfX3VHpeVEkOBQA";

  // Supervisor token
  const supervisorToken =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzIiwibmFtZSI6IlN1cGVydmlzb3IgVXNlciIsImVtYWlsIjoic3VwZXJ2aXNvckBleGFtcGxlLmNvbSIsInJvbGUiOiJzdXBlcnZpc29yIiwicGVybWlzc2lvbnMiOlsidmlld19yZXBvcnRzIl0sImV4cCI6MTc0ODI5ODMzNH0.XdofdzSYDIj8282xGROPhL_1A34UDfX3VHpeVEkOBQA";

  // Change this line to test different roles
  // localStorage.setItem("token", adminToken); // Try with different tokens

  // Update authState to match
  // localStorage.setItem(
  //   "authState",
  //   JSON.stringify({
  //     currentUser: {
  //       id: "2",
  //       name: "Manager User",
  //       email: "manager@example.com",
  //       role: "manager",
  //       permissions: ["manage_cvi", "manage_zones"],
  //     },
  //     loading: false,
  //     error: null,
  //   })
  // );

  return (
    <AlertProvider>
      <AuthProvider>
        <Router>
          <AlertStack />
          <Routes>
            {/* Auth Routes */}
            <Route path="/auth" element={<AuthLayout />}>
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="forgot-password" element={<ForgotPasswordPage />} />
              <Route index element={<Navigate to="/auth/login" replace />} />
            </Route>

            {/* Dashboard Routes */}
            <Route path="/" element={<DashboardLayout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route
                path="dashboard"
                element={
                  <Suspense fallback={<Loading />}>
                    <DashboardPage />
                  </Suspense>
                }
              />


              {/* Planning Route */}
              <Route
                path="planning"
                element={
                  <Suspense fallback={<Loading />}>
                    <PlanningPage />
                  </Suspense>
                }
              />

              {/* CVI Routes */}
              <Route
                path="cvi"
                element={
                  <Suspense fallback={<Loading />}>
                    <CviListPage />
                  </Suspense>
                }
              />
              <Route
                path="cvi/:id"
                element={
                  <Suspense fallback={<Loading />}>
                    <CviDetailPage />
                  </Suspense>
                }
              />
              <Route
                path="map"
                element={
                  <Suspense fallback={<Loading />}>
                    <CviMapPage />
                  </Suspense>
                }
              />

              {/* Sales Points Routes */}
              <Route
                path="sales-points"
                element={
                  <Suspense fallback={<Loading />}>
                    <SalesPointsPage />
                  </Suspense>
                }
              />
              <Route
                path="sales-points/:id"
                element={
                  <Suspense fallback={<Loading />}>
                    <SalesPointDetailPage />
                  </Suspense>
                }
              />

              {/* Zones Routes */}
              <Route
                path="zones"
                element={
                  <Suspense fallback={<Loading />}>
                    <ZonesPage />
                  </Suspense>
                }
              />
              <Route
                path="zones/:id"
                element={
                  <Suspense fallback={<Loading />}>
                    <ZoneDetailPage />
                  </Suspense>
                }
              />

              {/* Routes management */}
              <Route
                path="routes"
                element={
                  <Suspense fallback={<Loading />}>
                    <RoutesPage />
                  </Suspense>
                }
              />
              <Route
                path="routes/:id"
                element={
                  <Suspense fallback={<Loading />}>
                    <RouteDetailPage />
                  </Suspense>
                }
              />

              {/* Prospection Routes */}
              <Route
                path="prospection"
                element={
                  <Suspense fallback={<Loading />}>
                    <ProspectionPage />
                  </Suspense>
                }
              />
              <Route
                path="prospection/:id"
                element={
                  <Suspense fallback={<Loading />}>
                    <ProspectionDetailPage />
                  </Suspense>
                }
              />

              {/* Other Routes */}
              <Route
                path="reports"
                element={
                  <Suspense fallback={<Loading />}>
                    <ReportsPage />
                  </Suspense>
                }
              />
              <Route
                path="settings"
                element={
                  <Suspense fallback={<Loading />}>
                    <SettingsPage />
                  </Suspense>
                }
              />
            </Route>

            {/* Error Layout */}
            <Route element={<ErrorLayout />}>
              <Route path="*" element={<ErrorPage />} />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </AlertProvider>
  );
}

export default App;
