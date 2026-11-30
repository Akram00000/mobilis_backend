import { useContext, useState } from "react";
import { AuthContext } from "./context/AuthContext";

const RoleSwitcher = () => {
  const { logout } = useContext(AuthContext);
  const [selectedRole, setSelectedRole] = useState("admin");

  const switchRole = () => {
    // Create token based on selected role
    let token, authState;

    switch (selectedRole) {
      case "admin":
        token =
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwibmFtZSI6IkFkbWluIFVzZXIiLCJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIiwicGVybWlzc2lvbnMiOlsiYWxsIl0sImV4cCI6MTc0ODI5ODMzNH0.XdofdzSYDIj8282xGROPhL_1A34UDfX3VHpeVEkOBQA";
        authState = {
          currentUser: {
            id: "1",
            name: "Admin User",
            email: "admin@example.com",
            role: "admin",
            permissions: ["all"],
          },
          loading: false,
          error: null,
        };
        break;
      case "manager":
        token =
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyIiwibmFtZSI6Ik1hbmFnZXIgVXNlciIsImVtYWlsIjoibWFuYWdlckBleGFtcGxlLmNvbSIsInJvbGUiOiJtYW5hZ2VyIiwicGVybWlzc2lvbnMiOlsibWFuYWdlX2N2aSIsIm1hbmFnZV96b25lcyJdLCJleHAiOjE3NDgyOTgzMzR9.XdofdzSYDIj8282xGROPhL_1A34UDfX3VHpeVEkOBQA";
        authState = {
          currentUser: {
            id: "2",
            name: "Manager User",
            email: "manager@example.com",
            role: "manager",
            permissions: ["manage_cvi", "manage_zones"],
          },
          loading: false,
          error: null,
        };
        break;
      case "supervisor":
        token =
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzIiwibmFtZSI6IlN1cGVydmlzb3IgVXNlciIsImVtYWlsIjoic3VwZXJ2aXNvckBleGFtcGxlLmNvbSIsInJvbGUiOiJzdXBlcnZpc29yIiwicGVybWlzc2lvbnMiOlsidmlld19yZXBvcnRzIl0sImV4cCI6MTc0ODI5ODMzNH0.XdofdzSYDIj8282xGROPhL_1A34UDfX3VHpeVEkOBQA";
        authState = {
          currentUser: {
            id: "3",
            name: "Supervisor User",
            email: "supervisor@example.com",
            role: "supervisor",
            permissions: ["view_reports"],
          },
          loading: false,
          error: null,
        };
        break;
    }

    // Update localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("authState", JSON.stringify(authState));

    // Log out to trigger re-authentication
    logout();

    // Reload the page to apply changes
    window.location.reload();
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-medium mb-4">Role Switcher</h2>
      <div className="flex space-x-4 items-center">
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm"
        >
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="supervisor">Supervisor</option>
        </select>
        <button
          onClick={switchRole}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          Switch Role
        </button>
      </div>
    </div>
  );
};

export default RoleSwitcher;
