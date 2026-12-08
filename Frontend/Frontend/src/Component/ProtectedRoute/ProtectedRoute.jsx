import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import { roleHome } from "../../Utils/roles";

export default function ProtectedRoute({ allowedRoles }) {
  const { user } = useAuth();
  const location = useLocation();

  // 1. Login nahi hai -> login page
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;

  // 2. Login hai, par role allowed nahi -> apne dashboard pe
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={roleHome[user.role]} replace />;
  }

  // 3. Sab theek -> andar ke pages dikhao
  return <Outlet />;
}