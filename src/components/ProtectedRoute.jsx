import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useUser } from '../context/UserContext';

export default function ProtectedRoute({ children, requireProfile = true }) {
  const { isAuthenticated } = useAuth();
  const { activeProfile } = useUser();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (requireProfile && !activeProfile) {
    return <Navigate to="/profiles" replace />;
  }

  return children;
}
