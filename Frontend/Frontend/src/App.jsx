import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext";
import ProtectedRoute from "./Component/ProtectedRoute/ProtectedRoute";

import HomePage from "./Pages/HomePage";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";

import AdminLayout from "./Pages/Admin/AdminLayout";
import AdminOverview from "./Pages/Admin/AdminOverview";
import AdminProjects from "./Pages/Admin/AdminProjects";
import AdminTasks from "./Pages/Admin/AdminTasks";
import AdminTeam from "./Pages/Admin/AdminTeam";

import EmployeeLayout from "./Pages/Employee/EmployeeLayout";
import EmployeeTasks from "./Pages/Employee/EmployeeTasks";
import EmployeeProfile from "./Pages/Employee/EmployeeProfile";
import VerifyOtpPage from "./Pages/VerifyOtpPage";

import OwnerLayout from "./Pages/Owner/OwnerLayout";
import OwnerCompanies from "./Pages/Owner/OwnerCompanies";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-otp" element={<VerifyOtpPage />} />

          {/* Sirf ADMIN */}
          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="tasks" element={<AdminTasks />} />
              <Route path="team" element={<AdminTeam />} />
            </Route>
          </Route>

          {/* Sirf EMPLOYEE */}
          <Route element={<ProtectedRoute allowedRoles={["EMPLOYEE"]} />}>
            <Route path="/employee" element={<EmployeeLayout />}>
              <Route index element={<EmployeeTasks />} />
              <Route path="profile" element={<EmployeeProfile />} />
            </Route>
          </Route>

          {/* Sirf OWNER (website owner) */}
          <Route element={<ProtectedRoute allowedRoles={["OWNER"]} />}>
            <Route path="/owner" element={<OwnerLayout />}>
              <Route index element={<OwnerCompanies />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
